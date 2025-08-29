"use server"

import { GenericError, ValidationError } from "@/lib/errorClass"
import { getPasswordResetTokenByToken } from "@/lib/resetTokenHelper"
import { catchError } from "@/lib/utils"

export const validateToken = async (token: string | null) => {

    //check token
    if(!token) {
        throw new ValidationError("This link is not valid. Please resend password reset link.")
    }

    //validate token
    const [error, existingToken] = await catchError(getPasswordResetTokenByToken(token))

    //handles exception if database is unable to validate token
    if (error) {
        throw new GenericError(error)
    }

    //handles exception for invalid token
    if (!existingToken) {
        throw new ValidationError("This link is not valid. Please resend password reset link.")
    }

    //check token expiry
    const hasExpired = new Date(existingToken.expires) < new Date()

    //handles exception for expired token
    if (hasExpired) {
        throw new ValidationError("This link has expired.")
    }
}