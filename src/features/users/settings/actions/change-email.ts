"use server"

import { generateEmailContent, sendEmail } from "@/nodemailer"

import { generateVerificationCode } from "@/lib/verificationCodeHelper"
import { catchError } from "@/lib/utils"
import { GenericError } from "@/lib/errorClass"
import { auth } from "@/auth"

export const sendCode = async (email: string) => {

    //authenticate user session
    const session = await auth()

    //handle exception if user not logged in or Authjs having issues
    if (!session?.user) {
        throw new Error ("Unauthorized")
    }

    //generate verification code
    const [verificationCodeError, verificationCode] = await catchError(generateVerificationCode(email))

    //handles exception if verification code is unable to generate
    if (verificationCodeError) {
        throw new GenericError(verificationCodeError)
    }

    //handles exception for generation of verification code fails
    if (!verificationCode) {
        throw new GenericError("Failed to generate verification code")
    }

    //generate email content with verification code
    const [emailContentError, emailContent] = await catchError(generateEmailContent("EMAIL_VERIFICATION", verificationCode.code))

    //handles exception if generation of email content fails
    if (emailContentError) {
        throw new GenericError(emailContentError)
    }

    //handles exception if no email content was generated
    if (!emailContent) {
        throw new GenericError("Failed to generate email content")
    }

    //send email with verification via nodemailer
    const [sendEmailError] = await catchError(sendEmail(emailContent, email))

    //handles exception if verification email failed to send out
    if (sendEmailError) {
        throw new GenericError(sendEmailError)
    }

}