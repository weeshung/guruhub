"use server"

import { z } from "zod";

import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

import { UpdateNameSchema } from "@/features/users/settings/schema";
import { updateUserName } from "@/lib/userHelper";
import { catchError } from "@/lib/utils";
import { GenericError } from "@/lib/errorClass";

export const updateName = async (values: z.infer<typeof UpdateNameSchema>) => {
    
    //authenticate user session
    const session = await auth()

    //handle exception if user not logged in or Authjs having issues
    if (!session?.user) {
        throw new Error ("Unauthorized")
    }
    
    //update user name in database
    const [error] = await catchError(updateUserName(session.user.email, values.name))

    if (!error) {
        //purge cache to allow revalidation of page from server
        revalidatePath("/settings/account")
        return "Name is updated sucessfully!"
    } else {
        //handles exception if database is unable to update name
        throw new GenericError(error)
    }
}
