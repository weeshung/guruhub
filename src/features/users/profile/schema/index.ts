import * as z from "zod"

import { ACCEPTED_FILE_TYPES, MAX_UPLOAD_SIZE } from "@/features/users/profile/constants"

export const UserProfileSchema = z.object({
    file: z.instanceof(File)
    .refine((file) => file.size <= MAX_UPLOAD_SIZE.control, MAX_UPLOAD_SIZE.message)
    .refine((file) => ACCEPTED_FILE_TYPES.control.includes(file.type), ACCEPTED_FILE_TYPES.message)
})


export const UserInfoSchema = z.object({
    username: z.string().min(3, {
        message: "Minimum 3 characters required"
    }),
    bio: z.optional(z.string())
})