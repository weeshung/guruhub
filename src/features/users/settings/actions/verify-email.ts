"use server"

import { z } from "zod"

import { revalidatePath } from "next/cache"

import { EmailSchema } from "@/schema"

import { deleteVerificationCodeById, getVerificationCodeByCode } from "@/lib/verificationCodeHelper"

import { updateUserEmail } from "@/lib/userHelper"

import { CodeSchema } from "@/features/users/settings/schema"
import { catchError } from "@/lib/utils"
import { GenericError, ValidationError } from "@/lib/errorClass"
import { auth } from "@/auth"

export const verifyExistingEmail = async (values: z.infer<typeof CodeSchema>) => {

    //deconstructed verification code from input fields
    const { code } = values

    //handles exception if code does not exist
    if(!code) {
        throw new Error ("Invalid Code")
    }

    //verifying code against database
    const [error, existingCode] = await catchError(getVerificationCodeByCode(code))

    if (error) {
        throw new GenericError(error)
    }

    //handles exception if verification code is invalid
    if (!existingCode) {
        throw new ValidationError("Invalid Code")
    }

    //check if verification code expired
    const hasExpired = new Date(existingCode.expires) < new Date()

    //handles exception when code expired
    if (hasExpired) {
        throw new ValidationError("Code has expired!")
    }

    //no error handling is needed since delete verification code is not critical
    //error logging is already done on the function itself
    await deleteVerificationCodeById(existingCode.id)
}

export const verifyUpdateEmail = async (values: z.infer<typeof EmailSchema>) => {

    //authenticate user session
    const session = await auth()

    //handle exception if user not logged in or Authjs having issues
    if (!session?.user) {
        throw new Error ("Unauthorized")
    }

    //deconstruct values from input fields
    const { email, code } = values

    //handles exception if code does not exist
    if(!code) {
        throw new ValidationError("Invalid Code")
    }

    //verifying code against database
    const [error, existingCode] = await catchError(getVerificationCodeByCode(code))

    //handles exception if database is unable to verify code
    if (error) {
        throw new GenericError(error)
    }

    //handles exception if verification code is invalid
    if (!existingCode) {
        throw new ValidationError("Invalid Code")
    }

    //check if verification code expired
    const hasExpired = new Date(existingCode.expires) < new Date()

    //handles exception when code expired
    if (hasExpired) {
        throw new ValidationError("Code has expired!")
    }

    //delete verification code since it is no longer needed in the database
    //no error handling is needed since delete verification code is not critical
    //error logging is already done on the function itself
    await deleteVerificationCodeById(existingCode.id)

    //update user email in database

    const [updateUserEmailError] = await catchError(updateUserEmail(session.user.id, email))

    if (!updateUserEmailError) {
        //purge cache to allow revalidation of page from server
        revalidatePath("/settings/account")
        return "Email has been updated!"
    } else {
        //handles exception if database is unable to update email
        throw new GenericError(updateUserEmailError)
    }
}