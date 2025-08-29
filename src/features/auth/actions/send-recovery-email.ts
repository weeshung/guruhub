"use server"

import * as z from "zod"

import { generateEmailContent, sendEmail } from "@/nodemailer"
import { EmailSchema } from "@/schema"

import { generatePasswordResetToken } from "@/lib/resetTokenHelper"
import { getUserByEmail } from "@/lib/userHelper"
import { catchError } from "@/lib/utils"
import { GenericError, ValidationError } from "@/lib/errorClass"

export const sendPasswordRecoveryEmail = async (values: z.infer<typeof EmailSchema>) => {
    //form inputs are validated with zod schema
    const validatedFields = EmailSchema.safeParse(values)

    //handles exception when validated fails
    if (!validatedFields.success) {
        throw new ValidationError("Invalid email!")
    }

    //deconstruct the email from validatedFields.data
    const { email } = validatedFields.data

    //check for existing email in the database
    const [existingUserError, existingUser] = await catchError(getUserByEmail(email))

    //handles exception if database is unable to validate existing emails
    if (existingUserError) {
        throw new GenericError(existingUserError)
    }

    //handles exception when email does not exist in the database
    if (!existingUser) {
        throw new ValidationError("Email not found")
    }

    //generate password reset token
    const [passwordResetTokenError, passwordResetToken] = await catchError(generatePasswordResetToken(email))

    //handles exception for generation of password reset token fails
    if (passwordResetTokenError) {
        throw new GenericError(passwordResetTokenError)
    }

    //handles exception for generation of password reset token fails
    if(!passwordResetToken) {
        throw new GenericError("Failed to generate password reset token!")
    }

    //generate email content with password reset token link
    const [emailContentError, emailContent] = await catchError(generateEmailContent("RESET_PASSWORD", passwordResetToken.token))

    //handles exception if generation of email content fails
    if (emailContentError) {
        throw new GenericError(emailContentError)
    }

    //handles exception if no email content was generated
    if (!emailContent.body && !emailContent.subject) {
        throw new GenericError("Failed to generate email content")
    }

    //send email with password reset token link with nodemailer    
    const [sendEmailError] = await catchError(sendEmail(emailContent, email))

    //handles exception if verification email failed to send out
    if (!sendEmailError) {
        return "We've sent an email to " + email + ". Click the link in the email to reset your password"
    } else {
        throw new GenericError(sendEmailError)
    }

}