import * as z from "zod"

export const CodeSchema = z.object({
    code: z.string().min(1, {
        message: "Verification code required"
    })
})

export const UpdateNameSchema = z.object({
    name: z.optional(z.string())
})

export const ChangePasswordSchema = z.object({
    currentPassword: z.string().min(8, {
        message: "Minimum 8 characters required"
    }),
    newPassword: z.string().min(8, {
        message: "Minimum 8 characters required"
    }),
    confirmPassword: z.string()
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"]
})