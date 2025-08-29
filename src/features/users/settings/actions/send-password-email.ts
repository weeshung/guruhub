"use server"

import { auth } from "@/auth"
import { generateEmailContent, sendEmail } from "@/nodemailer"
import { generatePasswordResetToken } from "@/lib/resetTokenHelper"
import { catchError } from "@/lib/utils"
import { GenericError } from "@/lib/errorClass"

export const sendSetPasswordEmail = async (email: string) => {

    //authenticate user session
    const session = await auth()

    //handle exception if user not logged in or Authjs having issues
    if (!session?.user) {
        throw new Error ("Unauthorized")
    }

    //generate password reset token
    const [passwordResetTokenError, passwordResetToken] = await catchError(generatePasswordResetToken(email))

    //handles exception for generation of password reset token fails
    if (passwordResetTokenError) {
        throw new GenericError(passwordResetTokenError)
    }

    //handle exception if token failed to generated
    if(!passwordResetToken) {
        throw new GenericError("Failed to generate password reset token!")
    }

    //send email with password reset token link with nodemailer
    const [emailContentError, emailContent] = await catchError(generateEmailContent("SET_PASSWORD", passwordResetToken.token))

    //handles exception if generation of email content fails
    if (emailContentError) {
        throw new GenericError(emailContentError)
    }

    //handles exception if no email content was generated
    if (!emailContent) {
        throw new GenericError("Failed to generate email content")
    }

    //send email with password reset token link with nodemailer
    const [sendEmailError] = await catchError(sendEmail(emailContent, email))

    //handles exception if verification email failed to send out
    if (sendEmailError) {
        throw new GenericError(sendEmailError)
    }
}