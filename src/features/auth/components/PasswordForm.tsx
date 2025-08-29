"use client"

import * as z from "zod"
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import { 
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage 
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormError } from "@/components/auth-user/FormError";
import { FormSuccess } from "@/components/auth-user/FormSuccess";


import { ResetPasswordSchema } from "@/features/auth/schema";
import { resetPassword } from "@/features/auth/actions/reset-password";


export const PasswordForm = () => {
    //nextjs hook to read current URL string
    const searchParams = useSearchParams()
    
    //retrieve values of token in the url string eg ?error=xxxxx. xxxx is being retrieved
    const token = searchParams.get("token")

    //state to handle and display caught execeptions
    const [error, setError] = useState<string | undefined>("");

    //state to handle success message for resetting password
    const [success, setSuccess] = useState<string | undefined>("");

    //give low priority to state updates such that it does not block all other high priority updates 
    const [isPending, startTransition] = useTransition();
    
    //Using react useForm hooks to manage form fields validation with zod schemas and form fields state management
    const resetPasswordForm = useForm<z.infer<typeof ResetPasswordSchema>>({
        resolver: zodResolver(ResetPasswordSchema),
        defaultValues:{
            newPassword: "",
            confirmPassword: ""
        },
        mode: "onChange"
    })

    //update new password
    const resetPasswordSubmit = (values: z.infer<typeof ResetPasswordSchema>) => {
        setError("")
        setSuccess("")
        startTransition(() => {
            resetPassword(values, token)
                .then((response) => {
                    setSuccess(response)
                })
                .catch(error => {
                    setError(error.message)
                })
        })
    }
        
    return (
        <>
            {success ? (
                <div className="space-y-4">
                    <FormSuccess message={success} />
                    <div className="text-sm">
                        Please <Link href="/login" className="text-blue-600 hover:underline">Click here</Link> to login.
                    </div>   
                </div>  
            ): (
                <Form {...resetPasswordForm}>
                    <form
                    onSubmit={resetPasswordForm.handleSubmit(resetPasswordSubmit)} 
                        className="space-y-4"
                    >
                        <div className="space-y-2">
                            <FormField 
                                control={resetPasswordForm.control}
                                name="newPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>New Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                disabled={isPending}
                                                type="password"
                                                {...field}                                         
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField 
                                control={resetPasswordForm.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Confirm Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                disabled={isPending}
                                                type="password"
                                                {...field}                                         
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormError message={error} />                    
                        <Button
                            type="submit"
                            disabled={isPending || !resetPasswordForm.formState.isValid}
                            className="w-full text-sm font-semibold"
                        >
                            Submit
                        </Button>
                    </form>
                </Form>
            )}            
        </>
    )
}
