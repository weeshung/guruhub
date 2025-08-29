"use server"

import { z } from "zod";
import { AuthError } from "next-auth";
import { isRedirectError } from "next/dist/client/components/redirect";

import { signIn } from "@/auth";
import { DEFAULT_LOGIN_REDIRECT } from "@/auth/route.config";
import { GenericError, ValidationError } from "@/lib/errorClass";
import { catchError } from "@/lib/utils";

import { LoginSchema } from "@/features/auth/schema";

export const login = async (values: z.infer<typeof LoginSchema>) => {
    //form inputs are validated with zod schema
    const validatedFields = LoginSchema.safeParse(values)

    //handles exception when validated fails
    if(!validatedFields.success) {
        throw new ValidationError("Invalid Credentials!")
    }

    //deconstruct the two input fields from validatedFields.data
    const { email, password } = validatedFields.data

    //apply try catch as authjs verifies the credentials via the code in auth.config.ts.
    //thereafter it creates and sign the jwt token
    //the middleware will then verifies the jwt token
    //all these are abstracted away by authjs
    
        const [error] = await catchError(signIn("credentials", {
            email,
            password,
            redirectTo: DEFAULT_LOGIN_REDIRECT
        }))        
        
        if (error) {
            //handles exception listed in AuthError
            //AuthError (a list of predefined errors by Authjs. refer for their website for documentation on these errors) 
            if (error instanceof AuthError) {
                switch (error.type) {
                    case "CredentialsSignin":
                        // Throw a plain string for CredentialsSignin errors
                        throw new ValidationError("Invalid email or password.")
            
                    default:
                        // Log the error message and throw a new Error with the stack trace
                        throw new GenericError("AuthError:", error.message)
                }
            }
            // //handles the redirect error bug causes by Authjs whenever authentication occurs
            // //can remove once they fixed their bug
            if (isRedirectError(error)) {
                throw error
            } else {
                throw new GenericError(error)
            }            
        }
}
