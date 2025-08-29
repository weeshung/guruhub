"use server"

import * as z from "zod"
import bcrypt from "bcryptjs"

import { deletePasswordResetTokenById, getPasswordResetTokenByToken } from "@/lib/resetTokenHelper"
import { getUserByEmail, updateUserPassword } from "@/lib/userHelper"
import { GenericError, ValidationError } from "@/lib/errorClass"
import { catchError } from "@/lib/utils"

import { ResetPasswordSchema } from "@/features/auth/schema"

export const resetPassword = async (
    values: z.infer<typeof ResetPasswordSchema>,
    token?: string | null
) => {
    //form inputs are validated with zod schema
    const validatedFields = ResetPasswordSchema.safeParse(values)

    //handles exception when validated fails
    if (!validatedFields.success) {
        throw new ValidationError("Invalid Fields!")
    }

    //check token
    if(!token) {
        throw new GenericError("Password Reset Token not found!")
    }

    //validate token
    const [existingTokenError, existingToken] = await catchError(getPasswordResetTokenByToken(token))

    //handles exception if database is unable to validate token
    if (existingTokenError) {
        throw new GenericError(existingTokenError)
    }

    //handles exception for invalid password reset token
    if (!existingToken) {
        throw new GenericError("Invalid password reset token!")
    }

    //validate user
    const [existingUserError, existingUser] = await catchError(getUserByEmail(existingToken.email))

    //handles exception if database have issues in retrieving the user
    if (existingUserError) {
        throw new GenericError(existingUserError)
    }

    //handles exception if user does not exist in the database
    if (!existingUser) {
        throw new GenericError("User can't be found in the database!")
    }

    //decontruct confirm password from input fields
    const { confirmPassword } = validatedFields.data

    //encrypt password
    const [hashedPasswordError, hashedPassword] = await catchError(bcrypt.hash(confirmPassword, 10))

    //handles exception if bcrypt hashing function has errors
    if (hashedPasswordError) {
        throw new GenericError(hashedPasswordError)
    }

    //handles exception if password encryption fails
    if (!hashedPassword) {
        throw new GenericError("Password hashing failed!")
    }

    //updating password in database
    const [updateUserPasswordError] = await catchError(updateUserPassword(existingUser.id, hashedPassword))

    //handles exception if database has issues updating
    if (updateUserPasswordError) {
        throw new GenericError(updateUserPasswordError)
    }
    
    //TODO run cron job to delete leftover password reset token

    //delete token from database to clear database from unused or expired token
    //since deleting unused reset token is not critical, error logging is done within the function itself
    //No error needs to be thrown to stop the process
    await deletePasswordResetTokenById(existingToken.id)

    return "You've successfully changed your password."
}