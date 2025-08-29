"use client"

import { useTransition } from "react"
import { toast } from "sonner"

import { useModal } from "@/hooks/use-modal-store"
import { Button } from "@/components/ui/button"

import { sendCode } from "@/features/users/settings/actions/change-email"
import { User } from "@prisma/client"

export const EmailField = ( { user }: { user: User  }) => {

    //give low priority to state updates such that it does not block all other high priority updates
    const [isPending, startTransition] = useTransition()

    //deconstruct onOpen handler that controls the activation of the modal from zustand store
    const { onOpen } = useModal()

    //sending code to user current email for verification
    const emailChange = () => {
        startTransition(() => {
            if(user.email) {
                sendCode(user.email)
                    .catch(error => {
                        toast.error(error.message)
                    })
                onOpen("existingEmailVerify", user.email) //open email verification modal               
            } else {
                toast.error("Unauthorized")
            }            
        })
    }

    return (
    <div className="flex justify-between items-center">
        <div className="space-y-3">
            <div className="text-sm text-muted-foreground font-semibold">Email</div>
            <div className="text-sm">{user.email}</div>
        </div>
        <Button
            disabled={isPending}
            onClick={emailChange} 
            variant="link2" 
            className="font-semibold text-blue-500"
        >
            Update  
        </Button>
    </div>
    )
}
