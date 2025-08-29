"use client"

import * as z from "zod"

import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { zodResolver } from "@hookform/resolvers/zod";

import { useModal } from "@/hooks/use-modal-store"
import { resendEmail } from "@/actions/auth-user/resend-email";

import { FormError } from "@/components/auth-user/FormError";
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog"
import { 
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import { CodeSchema } from "@/features/users/settings/schema";
import { verifyExistingEmail } from "@/features/users/settings/actions/verify-email";

export const ExistingEmailModal = () => {
    //state to handle and display caught execeptions
    const [error, setError] = useState<string | undefined>(undefined);

    //give low priority to state updates such that it does not block all other high priority updates
    const [isPending, startTransition] = useTransition();

    //state to handle the number of seconds before verification code expired
    const [seconds, setSeconds] = useState<number>(0);

    //state to handle the activation of countdown timer
    const [activeTimer, setActiveTimer] = useState<boolean>(false); 
    
    //deconstruct relevant handler that controls the activation of the modal from zustand store
    const { isOpen, onOpen, onClose, type, email } = useModal()

    //Associate type to existingEmailVerify such that the modal below will open when type is existingEmailVerify
    const isModalOpen = isOpen && type === "existingEmailVerify"

    //Using react useForm hooks to manage form fields validation with zod schemas and form fields state management
    const verifyForm = useForm<z.infer<typeof CodeSchema>>({
        resolver: zodResolver(CodeSchema),
        defaultValues:{
            code: ""
        },
        mode: "onChange"
    })

    //side effect to activate timer when modal is open
    useEffect(() => {
        if(isModalOpen) {
            setError(undefined)
            setActiveTimer(true)
            setSeconds(60)
        }
    }, [isModalOpen]);

    //side effect that triggers when the state of activeTimer and email changes
    //start countdown when activeTimer is true
    //using setInterval to call countdown function every second (1000 milisecond)
    //applying nodejs timer object to use clearinterval function to exit countdown function
    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (activeTimer) {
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
    }, [activeTimer]);

    //verify verification code send to existing email
    const verifySubmit = (values: z.infer<typeof CodeSchema>) => {        
        startTransition(() => {
            verifyExistingEmail(values)
                .then(() => {
                    verifyForm.reset()                    
                    onClose()                    
                    onOpen("updateEmail") //open password exist modal 
                })
                .catch(error => {
                    setError(error.message)
                })
        })
    }

    //send email again after initial verification code expired
    //reset timer to 60 seconds and reactivate timer
    const resendClick = () => {
        resendEmail(email)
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
        setActiveTimer(false)
        setSeconds(0)
        onClose()
    }

    return (
        <Dialog open={isModalOpen} onOpenChange={handleClose}>
            <DialogContent className="w-[400px] space-y-2">
                <DialogHeader>
                    <DialogTitle className="text-xl">
                        Verify your existing email
                    </DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    Before updating your email, enter code sent to {email} first
                </DialogDescription>
                <Form {...verifyForm}>
                    <form
                        onSubmit={verifyForm.handleSubmit(verifySubmit)} 
                        className="space-y-2"
                    >
                        <FormField 
                            control={verifyForm.control}
                            name="code"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Verification code</FormLabel>
                                    <FormControl>
                                        <Input
                                            disabled={isPending}
                                            className="w-60 focus-visible:ring-blue-500"
                                            {...field}
                                            onChange={(e) => {
                                                field.onChange(e)
                                                handleChange()
                                            }}                                                         
                                        />
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                        <div className="flex space-x-1 items-center">
                            <p className="text-sm text-muted-foreground">Didn&apos;t receive a code?</p>
                            <button type="button" disabled={activeTimer} onClick={resendClick} className="text-blue-500 text-sm disabled:text-muted-foreground">
                                Resend {activeTimer && `in ${seconds}s`}
                            </button>                                    
                        </div>
                        <FormError message={error} />
                        <DialogFooter>              
                            <Button
                                type="submit"
                                size="sm"
                                disabled={isPending || !verifyForm.formState.isValid}
                                className="text-sm font-semibold bg-blue-500"
                            >
                                Verify code
                            </Button>
                        </DialogFooter>      
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
