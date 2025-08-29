"use server"

import { generateEmailContent, sendEmail } from "@/nodemailer"

import { GenericError } from "@/lib/errorClass"
import { catchError } from "@/lib/utils"
import { generateVerificationCode } from "@/lib/verificationCodeHelper"

export const resendEmail = async(email: string) => {
    
    //generate verification code
    const [verificationCodeError, verificationCode] = await catchError(generateVerificationCode(email))

    if (verificationCodeError) {
        throw new GenericError(verificationCodeError)
    }

    //handles exception if generation of verification code fails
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
    if ((!emailContent.body && !emailContent.subject)) {
        throw new GenericError("Failed to generate email content")
    }

    //send email with verification via nodemailer
    const [sendEmailError] = await catchError(sendEmail(emailContent, email))

    //handles exception if verification email failed to send out
    if (!sendEmailError) {
        return("Verification email has been sent!") 
    } else {
        throw new GenericError(sendEmailError)
    }
}