"use server"

import { z } from "zod";

import { EmailSchema } from "@/schema";
import { generateEmailContent, sendEmail } from "@/nodemailer";

import { generateVerificationCode } from "@/lib/verificationCodeHelper";
import { getUserByEmail } from "@/lib/userHelper";
import { catchError } from "@/lib/utils";
import { GenericError } from "@/lib/errorClass";

export const validateEmail = async (values: z.infer<typeof EmailSchema>) => {
    //form inputs are validated with zod schema
    const validatedFields = EmailSchema.safeParse(values) 
    
    //handles exception when validated fails
    if(!validatedFields.success) {
        throw new Error ("Invalid fields!")
    }

    //deconstruct the email from validatedFields.data
    const { email } = validatedFields.data

    //check for existing email in the database
    const [existingUserError, existingUser] = await catchError(getUserByEmail(email))

    if (existingUserError) {
        throw new GenericError(existingUserError)
    }

    //handles exception when email exist
    if (existingUser) {
        throw new Error ("Email already in use!")
    }
    
    //generate verification code
    const [verificationCodeError, verificationCode] = await catchError(generateVerificationCode(email))

    //handles exception if generation of verification code fails
    if (verificationCodeError) {
        throw new GenericError(verificationCodeError)
    }

    //handles exception for no verification code was generated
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
    if (!emailContent.body && !emailContent.subject) {
        throw new GenericError("Failed to generate email content")
    }

    //send email with verification via nodemailer
    const [sendEmailError] = await catchError(sendEmail(emailContent, email))

    //handles exception if verification email failed to send out
    if (sendEmailError) {
        throw new GenericError(sendEmailError)
    }
}