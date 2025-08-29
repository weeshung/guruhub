"use client"

import * as z from "zod"
import { toast } from "sonner";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useModal } from "@/hooks/use-modal-store"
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

import { changePassword } from "@/features/users/settings/actions/change-password";
import { ChangePasswordSchema } from "@/features/users/settings/schema";

export const PasswordExistModal = () => {
    //state to handle and display caught execeptions
    const [error, setError] = useState<string | undefined>("");

    //give low priority to state updates such that it does not block all other high priority updates
    const [isPending, startTransition] = useTransition();

    //deconstruct relevant handler that controls the activation of the modal from zustand store
    const { isOpen, onClose, type } = useModal();

    //Associate type to passwordExist such that the modal below will open when type is passwordExist
    const isModalOpen = isOpen && type === "passwordExist"
    
    //side effect to activate timer when modal is open
    useEffect(() => {
        if(isModalOpen) {
            setError(undefined)
        }
    }, [isModalOpen])

    //Using react useForm hooks to manage form fields validation with zod schemas and form fields state management
    const changeForm = useForm<z.infer<typeof ChangePasswordSchema>>({
        resolver: zodResolver(ChangePasswordSchema),
        defaultValues:{
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""            
        },
        mode: "onChange"
    })

    const passwordSubmit = (values: z.infer<typeof ChangePasswordSchema>) => {
        startTransition(() => {
            changePassword(values)
                .then((response) => { 
                    changeForm.reset()
                    onClose()
                    toast.success(response)
                })
                .catch(error => {
                    setError(error.message)
                })
        })
    }
    
    //clear all fields on the form modal
    //close the form modal
    const handleClose = () => {
        changeForm.reset()
        onClose()
    }

    //this function resets the state of caught exception when triggered.
    //Use on input fields to reset the error when input fields changes to enhance user exeperience since error is message is cleared.
    const handleChange = () => {
        if (error !== "") {
            setError(undefined);
        }
    };

    return (
        <Dialog open={isModalOpen} onOpenChange={handleClose}>
            <DialogContent className="w-[400px] space-y-2">
                <DialogHeader>
                    <DialogTitle className="text-xl">
                        Change password
                    </DialogTitle>
                </DialogHeader>
                <Form {...changeForm}>
                    <form
                        onSubmit={changeForm.handleSubmit(passwordSubmit)} 
                        className="space-y-2"
                    >
                        <FormField 
                                control={changeForm.control}
                                name="currentPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Current Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                disabled={isPending}
                                                type="password"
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
                            <FormField 
                                control={changeForm.control}
                                name="newPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>New Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                disabled={isPending}
                                                type="password"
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
                            <FormField 
                                control={changeForm.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Confirm Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                disabled={isPending}
                                                type="password"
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
                        <FormError message={error} />
                        <DialogFooter>              
                            <Button
                                type="submit"
                                size="sm"
                                //disable button when button is triggered or when form fields does not meet the zod schema validation requirements
                                disabled={isPending || !changeForm.formState.isValid}
                                className="text-sm font-semibold bg-blue-500"
                            >
                                Submit
                            </Button>
                        </DialogFooter>      
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
