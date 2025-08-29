"use server"

import { z } from "zod";

import { EmailSchema } from "@/schema";
import { deleteVerificationCodeById, getVerificationCodeByCode } from "@/lib/verificationCodeHelper";
import { catchError } from "@/lib/utils";
import { GenericError, ValidationError } from "@/lib/errorClass";

export const verify = async (values: z.infer<typeof EmailSchema>) => {

    //deconstructed verification code from input fields
    const { code } = values

    //handles exception if code does not exist
    if(!code) {
        throw new ValidationError ("Invalid Code")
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

    //no error handling is needed since delete verification code is not critical
    //error logging is already done on the function itself
    await deleteVerificationCodeById(existingCode.id)

}