"use client"

import { useTransition } from "react";
import { toast } from "sonner";

import { useModal } from "@/hooks/use-modal-store";
import { Button } from "@/components/ui/button";

import { checkPasswordExist } from "@/features/users/settings/actions/check-password";
import { sendSetPasswordEmail } from "@/features/users/settings/actions/send-password-email";
import { User } from "@prisma/client";

export const PasswordField = ( { user }: { user: User  }) => {
    //give low priority to state updates such that it does not block all other high priority updates
    const [isPending, startTransition] = useTransition()
    
    //deconstruct onOpen handler that controls the activation of the modal from zustand store
    const { onOpen } = useModal()

    //open passwordExist modal or noPassword modal depending on whether user have set their password before
    const passwordChange = () => {
        startTransition(() => {
            if(user.email) {
                //check password exist, user will then change password
                checkPasswordExist()
                    .then((response) => {
                        if(response) {                            
                            onOpen("passwordExist") //open password exist modal                                                       
                        }else {
                            //if password does not exist means account was created via OAuth, user can then set new password
                            //by setting new password, users can login via credentials going forward
                            sendSetPasswordEmail(user.email)
                                .catch(error => {
                                    toast.error(error.message)
                                })
                            onOpen("noPassword", user.email) //open no password modal                          
                        }
                    })
                    .catch(error => {
                        toast.error(error.message)
                    })
            } else {
                toast.error("Unauthorized")
            }      
        }) 
    }

    return (
        <div className="flex justify-between items-center">
                <div className="space-y-3">
                    <div className="text-sm text-muted-foreground font-semibold">Password</div>
                    <div>********</div>
                </div>
                <Button
                    disabled={isPending}
                    onClick={passwordChange} 
                    variant="link2" 
                    className="font-semibold text-blue-500"
                >
                    Update  
                </Button>
            </div>  
    )
}
