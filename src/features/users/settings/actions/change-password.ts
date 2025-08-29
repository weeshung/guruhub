"use server"

import * as z from "zod"
import bcrypt from "bcryptjs"

import { auth } from "@/auth"

import { ChangePasswordSchema } from "@/features/users/settings/schema"
import { GenericError, ValidationError } from "@/lib/errorClass"
import { catchError } from "@/lib/utils"
import { getUserById, updateUserPassword } from "@/lib/userHelper"

export const changePassword = async (
    values: z.infer<typeof ChangePasswordSchema>
) => {

    //authenticate user session
    const session = await auth()

    //handle exception if user not logged in or Authjs having issues
    if (!session?.user) {
        throw new Error ("Unauthorized")
    }

    //form inputs are validated with zod schema
    const validatedFields = ChangePasswordSchema.safeParse(values)

    //handle exception when validation fails
    if (!validatedFields.success) {
        throw new Error ("Something went wrong!")
    }
    
    //check whether user has a password set before
    const [error, user] = await catchError(getUserById(session.user.id))

    if (!error) {
        //handles exception if user does not have a password
        if(!user?.password) throw new GenericError("User does not have a passsword set!")
    } else {
        //handles exception if database failed to retrieve user
        throw new GenericError(error)
    }

    //deconstruct existing and new password from input fields
    const { confirmPassword, currentPassword } = validatedFields.data

    //verify existing password
    const [passwordsMatchError, passwordsMatch] = await catchError(bcrypt.compare(
        currentPassword,
        user?.password
    ))

    //handles exception if bcrypt compare function has errors
    if (passwordsMatchError) {
        throw new GenericError(passwordsMatchError)
    }

    //handle exception when password is incorrect
    if (!passwordsMatch) {
        throw new ValidationError("Incorrect password")
    }

    //encrypt password
    const [hashedPasswordError, hashedPassword] = await catchError(bcrypt.hash(confirmPassword, 10))

    //handles exception if bcrypt hash function has errors
    if (hashedPasswordError) {
        throw new GenericError(hashedPasswordError)
    }

    //handles exception if password encryption fails
    if (!hashedPassword) {
        throw new GenericError("Password hashing failed!")
    }

    //creating user data in database
    const [updateUserPasswordError] = await catchError(updateUserPassword(session.user.id, hashedPassword))

    //handles exception if database failed to update password
    if (!updateUserPasswordError) {
        return "You've successfully changed your password."
    } else {
        throw new GenericError(updateUserPasswordError)
    }
}