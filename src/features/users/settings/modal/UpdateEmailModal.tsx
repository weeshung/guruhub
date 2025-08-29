"use client"

import * as z from "zod"
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { useSession } from "next-auth/react";
import { zodResolver } from "@hookform/resolvers/zod";

import { EmailSchema } from "@/schema";
import { useModal } from "@/hooks/use-modal-store"
import { resendEmail } from "@/actions/auth-user/resend-email";
import { validateEmail } from "@/actions/auth-user/validate-email";

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog"
import { 
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { FormError } from "@/components/auth-user/FormError";

import { verifyUpdateEmail } from "@/features/users/settings/actions/verify-email";

export const UpdateEmailModal = () => {
    //state to handle new updated email to ensure it exist before sending out verification code
    const [isEmail, setIsEmail] = useState<string>("");

    //state to handle and display caught execeptions
    const [error, setError] = useState<string | undefined>(undefined);

    //give low priority to state updates such that it does not block all other high priority updates
    const [isPending, startTransition] = useTransition();

    //state to handle the number of seconds before verification code expired
    const [seconds, setSeconds] = useState<number>(0);

    //state to handle the activation of countdown timer
    const [activeTimer, setActiveTimer] = useState<boolean>(false); 

    //deconstruct relevant handler that controls the activation of the modal from zustand store
    const { isOpen, onClose, type } = useModal()

    //Associate type to updateEmail such that the modal below will open when type is updateEmail
    const isModalOpen = isOpen && type === "updateEmail"

    //deconstruct update handler from useSession
    //session data can be updated after database is updated
    const { update } = useSession()

    //Using react useForm hooks to manage form fields validation with zod schemas and form fields state management
    const verifyForm = useForm<z.infer<typeof EmailSchema>>({
        resolver: zodResolver(EmailSchema),
        defaultValues:{
            email: "",
            code: ""
        },
        mode: "onChange"
    })

    //side effect to activate timer when modal is open
    useEffect(() => {
        if(isModalOpen) {
            setError(undefined)
        }
    }, [isModalOpen]);

    //side effect that triggers when the state of activeTimer and email changes
    //start countdown when activeTimer and isEmail exist
    //using setInterval to call countdown function every second (1000 milisecond)
    //applying nodejs timer object to use clearinterval function to exit countdown function
    useEffect(() => {
        let timer: NodeJS.Timeout;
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


    //validate email
    const emailSubmit = (values: z.infer<typeof EmailSchema>) => {
        setError("")
        startTransition(() => {
            validateEmail(values)
                .then(() => {
                    setIsEmail(values.email)
                    setActiveTimer(true)
                    setSeconds(60)                    
                })
                .catch(error => {
                    setError(error.message)
                })
        })
    }

    //verify verification code
    const verifySubmit = (values: z.infer<typeof EmailSchema>) => {
        startTransition(() => {
            verifyUpdateEmail(values)
                .then((response) => {
                    update()
                        toast.success(response)
                        setIsEmail("")
                        verifyForm.reset()
                        onClose()                        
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

    //this function resets the state of caught exception when triggered.
    //Use on input fields to reset the error when input fields changes to enhance user exeperience since error is message is cleared.
    const handleChange = () => {
        if (error !== "") {
            setError(undefined);
        }
    };

    //clear all fields on the form modal
    //close the form modal
    const handleClose = () => {
        verifyForm.reset()
        setIsEmail("")
        onClose()
    }

    return (
        <Dialog open={isModalOpen} onOpenChange={handleClose}>
        <DialogContent className="w-[400px] space-y-2">
            <DialogHeader>
                <DialogTitle className="text-xl">
                    Update your email
                </DialogTitle>
            </DialogHeader>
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
                                    <FormLabel>New Email</FormLabel>
                                    <FormControl>
                                        <Input
                                            disabled={isPending}
                                            className="focus-visible:ring-blue-500"
                                            {...field}                                            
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
                                                className="focus-visible:ring-blue-500"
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
                    <DialogFooter>
                        <Button
                            type="submit"
                            size="sm"
                            disabled={isPending || !verifyForm.formState.isValid}
                            className="text-sm font-semibold bg-blue-500"
                        >
                            {!!isEmail ? "verify" : "update"}
                        </Button>
                    </DialogFooter>
                </form>
            </Form>
        </DialogContent>
    </Dialog>
    )
}
