"use server"

import { z } from "zod";
import { revalidatePath } from "next/cache";

import { auth } from "@/auth";
import { updateUserUsernameAndBio } from "@/lib/userHelper";
import { catchError } from "@/lib/utils";
import { GenericError } from "@/lib/errorClass";

import { UserInfoSchema } from "@/features/users/profile/schema";

export const updateInfo = async (values: z.infer<typeof UserInfoSchema>) => {
    
    const session = await auth()
    
    if (!session) {
        throw new Error ("Unauthorized")
    }

    //form inputs are validated with zod schema
    const validatedFields = UserInfoSchema.safeParse(values)

    //handle exception when validation fails
    if(!validatedFields.success) {
        throw new Error ("Invalid fields!")
    }

    //deconstruct username and bio from input fields
    const { username, bio } = validatedFields.data

    //update username and bio in database
    const [error] = await catchError(updateUserUsernameAndBio(session.user.id, username, bio))

    if (!error) {
        //purge cache to allow revalidation of page from server
        revalidatePath("/settings/profile")
        return "Username and bio are updated sucessfully!"
    } else {
        //handles exception if database is unable to update username and bio
        throw new GenericError(error)
    }
}
