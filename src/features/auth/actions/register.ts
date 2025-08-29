"use server"

import { z } from "zod";
import bcrypt from "bcryptjs"
import { AuthError } from "next-auth";
import { isRedirectError } from "next/dist/client/components/redirect";

import { signIn } from "@/auth";
import { DEFAULT_LOGIN_REDIRECT } from "@/auth/route.config";
import { createUser, getUserByUsername } from "@/lib/userHelper";
import { GenericError, ValidationError } from "@/lib/errorClass";
import { catchError } from "@/lib/utils";

import { RegisterSchema } from "@/features/auth/schema";

export const register = async (values: z.infer<typeof RegisterSchema>, email: string) => {
    //form inputs are validated with zod schema
    const validatedFields = RegisterSchema.safeParse(values)

    //handles exception when validated fails
    if(!validatedFields.success) {
        throw new ValidationError("Invalid fields!")
    }

    //deconstruct the two input fields from validatedFields.data
    const { username, password } = validatedFields.data

    //check for existing username in the database
    const [existingUserError, existingUser] = await catchError(getUserByUsername(username))

    //handles exception for retrieving user from database
    if (existingUserError) {
        throw new GenericError(existingUserError)
    }

    //handles exception when username exist
    if (existingUser) {
        throw new ValidationError("This username is already taken!")
    }

    //encrypt password
    const [hashedPasswordError, hashedPassword] = await catchError(bcrypt.hash(password, 10))

    //handles exception if bcrypt hash function has errors
    if (hashedPasswordError) {
        throw new GenericError(hashedPasswordError)
    }

    //handles exception if password encryption fails
    if (!hashedPassword) {
        throw new GenericError("Password hashing failed!")
    }

    //creating user data in database
    const [createUserError] = await catchError(createUser(email, username, hashedPassword))
    
    //handles exception for creating new user in database
    if (createUserError) {
        throw new GenericError(createUserError)
    }

    //apply try catch as authjs verifies the credentials via the code in auth.config.ts.
    //thereafter it creates and sign the jwt token
    //the middleware will then verifies the jwt token
    //all these are abstracted away by authjs
    
    const [signInError] = await catchError(signIn("credentials", {
        email,
        password,
        redirectTo: DEFAULT_LOGIN_REDIRECT
    }))
    
    if (signInError) {
        //handles exception listed in AuthError
        //AuthError (a list of predefined errors by Authjs. refer for their website for documentation on these errors
        if (signInError instanceof AuthError) {
            throw new GenericError("AuthError:", signInError.message)
        }
        //handles the redirect error bug causes by Authjs whenever authentication occurs
        //can remove once they fixed their bug
        if (isRedirectError(signInError)) {
            throw signInError
        } else {
            throw new GenericError(signInError)
        }
    }
}
