"use server"

import { isRedirectError } from "next/dist/client/components/redirect";

import { signOut } from "@/auth"
import { GenericError } from "@/lib/errorClass";
import { catchError } from "@/lib/utils";

export const logout = async () => {
    
    //signout by authjs, redirect to main page
    const [error] = await catchError(signOut({ redirectTo: "/", redirect: true }))

    if (error) {
        //handles the redirect error bug causes by Authjs whenever authentication occurs
        //can remove once they fixed their bug
        if (isRedirectError(error)) {
            throw error
        } else {
            throw new GenericError(error)
        } 
    }
}
 