"use server"

import { auth } from "@/auth"
import { GenericError } from "@/lib/errorClass"
import { getUserById } from "@/lib/userHelper"
import { catchError } from "@/lib/utils"

export const checkPasswordExist = async () => {
    //authenticate user session
    const session = await auth()

    //handle exception if user not logged in or Authjs having issues
    if (!session?.user) {
        throw new Error ("Unauthorized")
    }

    //check whether user has a password set before
    const [error, user] = await catchError(getUserById(session.user.id))

    if (!error) {
        //check password exist
        if (user?.password) {
            return true
        } else return false
    } else {
        //handles exception if database failed to retrieve user
        throw new GenericError(error)
    }

}
