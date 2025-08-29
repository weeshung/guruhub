"use client"

import * as z from "zod"
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";

import { EmailSchema } from "@/schema";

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

import { sendPasswordRecoveryEmail } from "@/features/auth/actions/send-recovery-email";

export const ForgetPasswordForm = () => {
    //state to handle and display caught execeptions
    const [error, setError] = useState<string | undefined>("");

    //state to handle success message for toast
    const [success, setSuccess] = useState<string | undefined>("");

    //state to handle no of times the resend link button was clicked to display a change in wordings
    const [counter, setCounter] = useState<number>(0);

    //give low priority to state updates such that it does not block all other high priority updates 
    const [isPending, startTransition] = useTransition();

    //Using react useForm hooks to manage form fields validation with zod schemas and form fields state management
    const forgetPasswordForm = useForm<z.infer<typeof EmailSchema>>({
        resolver: zodResolver(EmailSchema),
        defaultValues:{
            email: ""
        },
        mode: "onChange"
    })

    //send password reset token link
    const passwordEmailSubmit = (values: z.infer<typeof EmailSchema>) => {
        //reset error message
        setError("")
        //reset success message
        setSuccess("")
        startTransition(() => {
            sendPasswordRecoveryEmail(values)
                .then((response) => {
                    //set success message                     
                    setSuccess(response)
                    
                    //add counter to show that email has been sent before
                    setCounter(counter + 1)

                    //toast success notification only shows to notify user again when reset link is sent
                    //initial success response comes from sendPasswordRecoveryEmail
                    if(counter > 0) {
                        toast.success("Password reset link has been sent to your email!")
                    }
                })
                .catch(error => {
                    setError(error.message)
                })
        })
    }
    return (
        <Form {...forgetPasswordForm}>
                <form
                onSubmit={forgetPasswordForm.handleSubmit(passwordEmailSubmit)} 
                    className="space-y-4"
                >
                    <div className="space-y-2">
                        <FormSuccess message={success} />
                        <FormField 
                            control={forgetPasswordForm.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input
                                            disabled={isPending}
                                            className="border-gray-300 focus-visible:ring-offset-0 focus-visible:ring-sky-200 focus-visible:border-none transition delay-75"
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
                        disabled={isPending || !forgetPasswordForm.formState.isValid}
                        className="w-full text-sm font-semibold bg-blue-500 hover:bg-blue-500/80"
                    >
                        {counter === 0 ? "Send the link" : "Resend the link" }
                    </Button>
                </form>
            </Form>
    )
}
