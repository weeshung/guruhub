//Used by RegisterPage

"use client"

import * as z from "zod"
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import { EmailSchema } from "@/schema";
import { resendEmail } from "@/actions/auth-user/resend-email";
import { validateEmail } from "@/actions/auth-user/validate-email";


import { 
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage 
} from "@/components/ui/form"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormError } from "@/components/auth-user/FormError";

import { verify } from "@/features/auth/actions/verify";



type Props = {
    handleEmailState: (email: string) => void //handle the change in email state from parent RegisterPage
    handleVerifyState: (verify: boolean) => void //handle the change in verification state from parent RegisterPage
    isEmail: string //when the email state changes, the actual email is required for sending verification code
                    //controlled by handleEmailState handler
}

export const ValidateMailForm = ({
    handleEmailState,
    handleVerifyState,
    isEmail
}: Props) => {

    //state to handle and display caught execeptions
    const [error, setError] = useState<string | undefined>("");

    //give low priority to state updates such that it does not block all other high priority updates
    const [isPending, startTransition] = useTransition();

    //state to handle the number of seconds before verification code expired
    const [seconds, setSeconds] = useState<number>(0);

    //state to handle the activation of countdown timer
    const [activeTimer, setActiveTimer] = useState<boolean>(false);

    //nextjs hook to read current URL string
    const searchParams = useSearchParams()

    //retrieve values of error in the url string eg ?error=xxxxx. xxxx is being retrieved
    const paramError = searchParams.get('error')

    //handle OAuth error like OAuthAccountNotLinked when account was already created by the user using credentials or other OAuth providers. 
    //Manage the caught exception to display user-friendly message
    useEffect(() => {
        if(paramError) {
            switch (paramError) {
                default:
                    setError("Registration Failed. Please try again")
            }
        }
    }, [paramError]);

    //this function resets the state of caught exception when triggered.
    //Use on input fields to reset the error when input fields changes to enhance user exeperience since error is message is cleared.
    const handleChange = () => {
        if (error !== "") {
            setError(undefined);
        }
    };

    //Using react useForm hooks to manage form fields validation with zod schemas and form fields state management
    const verifyForm = useForm<z.infer<typeof EmailSchema>>({
        resolver: zodResolver(EmailSchema),
        defaultValues:{
            email: "",
            code:""
        },
        mode: "onChange"
    })

    //side effect that triggers when the state of activeTimer and email changes
    //start countdown when activeTimer and isEmail exist
    //using setInterval to call countdown function every second (1000 milisecond)
    //applying nodejs timer object to use clearinterval function to exit countdown function
    useEffect(() => {
        let timer: NodeJS.Timeout
        if (activeTimer && isEmail) {
                timer = setInterval(() => {
            setSeconds(prevSeconds => {
                if (prevSeconds <= 1) {
                setActiveTimer(false);
                clearInterval(timer);
                return 0;
                }
                return prevSeconds - 1;
            });
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [activeTimer, isEmail]);

    //verify verification code
    const verifySubmit = (values: z.infer<typeof EmailSchema>) => {
        setError("")
        startTransition(() => {
            verify(values)
                .then(() => {                    
                    handleVerifyState(true)                    
                })
                .catch(error => {
                    setError(error.message)
                })
        })
    }

    //validating email to ensure no existing email created
    //set email using email handler for sending email and registration later
    //set timer to 60 seconds and activate timer for countdown
    const emailSubmit = (values: z.infer<typeof EmailSchema>) => {
        setError("")
        startTransition(() => {                       
            validateEmail(values)
                .then(() => {                     
                    handleEmailState(values.email)
                    setActiveTimer(true)
                    setSeconds(60)
                })
                .catch(error => {                    
                    setError(error.message)
                })
        })
    }

    //send email again after initial verification code expired
    //reset timer to 60 seconds and reactivate timer
    const resendClick = () => {
        resendEmail(isEmail)
            .then((response) => {
                toast.success(response)
                setSeconds(60);
                setActiveTimer(true);
            })
            .catch(error => {
                setError(error.message)
            })
    }

    //regex expression to validate email input to be the standard email format
    //workaround to disable email submit button until a valid email format is inputted
    //since email schema contains both code and email, it can't be used to disable button
    const isInvalidEmailFormat = (email: string): boolean => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    return (
        <>
            <Form {...verifyForm}>
                <form
                onSubmit={!isEmail ? verifyForm.handleSubmit(emailSubmit) : verifyForm.handleSubmit(verifySubmit)} 
                    className="space-y-4"
                >
                    <div className="space-y-2">
                        <FormField 
                            control={verifyForm.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input
                                            disabled={isPending}
                                            {...field}
                                            onChange={(e) => {
                                                field.onChange(e)
                                                handleChange()
                                            }}                                         
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        {!!isEmail && (
                            <>
                                <FormField 
                                control={verifyForm.control}
                                name="code"                            
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Verification Code</FormLabel>
                                        <FormControl>
                                            <Input
                                                disabled={isPending}
                                                {...field}
                                                onChange={(e) => {
                                                    field.onChange(e)
                                                    handleChange()
                                                }}                                         
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <div className="flex space-x-1 items-center">
                                    <p className="text-sm text-muted-foreground">Didn&apos;t receive a code?</p>
                                    <button type="button" disabled={activeTimer} onClick={resendClick} className="text-blue-600 text-sm disabled:text-muted-foreground">
                                        Resend {activeTimer && `in ${seconds}s`}
                                    </button>                                    
                                </div>
                            </>
                        )}
                    </div>
                    <FormError message={error} />
                    <Button
                        type="submit"
                        //button is being used for both email validation and verification code validation
                        //using custom function to check email format is used for the initial email validation
                        //using form fields to meet zod schema requirement is used for subsequent verification code validation
                        disabled={!isEmail ? (isPending || isInvalidEmailFormat(verifyForm.getValues("email"))) : 
                            (isPending || !verifyForm.formState.isValid)} 
                        className="w-full text-xs font-semibold"
                    >
                        {!!isEmail ? "VERIFY" : "CONTINUE"}
                    </Button>
                </form>
            </Form>
        </>
    )
}
