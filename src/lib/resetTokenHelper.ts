import { v4 as uuidv4 } from "uuid"

import { db } from "@/lib/db"
import { catchError } from "@/lib/utils"
import { DatabaseError } from "@/lib/errorClass"

export const generatePasswordResetToken = async (email: string) => {

    const token = uuidv4()
    const expires = new Date(new Date().getTime() + 3600 * 1000)
    
    const [etError, existingToken] = await catchError(getPasswordResetTokenByEmail(email))

    //no need to throw error since it is not critical to delete verification code
    if (etError) {
        new DatabaseError(etError)
    }

    if(existingToken) {
        //no error handling is needed since delete token is not critical
        //error logging is already done on the function itself
        await deletePasswordResetTokenById(existingToken.id)        
    }

    //create passwordreset token
    //might want to split into a seperate function
    const [error, passwordResetToken] = await catchError(db.passwordResetToken.create({
        data:{
            email,
            token,
            expires
        }
    }))

    if (!error) {
        return passwordResetToken
    } else {
        throw new DatabaseError(error)
    }        
  
}

export const getPasswordResetTokenByToken = async (token: string) => {
    
    const [error, passwordResetToken] = await catchError(db.passwordResetToken.findUnique({
        where: { token }
    }))

    if (!error) {
        return passwordResetToken        
    } else {
        throw new DatabaseError(error)
    }

}

export const getPasswordResetTokenByEmail = async (email: string) => {

    const [error, passwordResetToken] = await catchError(db.passwordResetToken.findFirst({
        where: { email }
    }))

    if (!error) {
        return passwordResetToken
    } else {
        throw new DatabaseError(error)
    }

}

export const deletePasswordResetTokenById = async (id: string) => {
    const [error] = await catchError(db.passwordResetToken.delete({
        where: { id }
    }))

    if (error) {
        new DatabaseError(error)
    }
}
