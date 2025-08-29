"use client"

import { useModal } from "@/hooks/use-modal-store"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog"

export const NoPasswordModal = () => {
    //deconstruct relevant handler that controls the activation of the modal from zustand store
    const { isOpen, onClose, type, email } = useModal()

    //Associate type to noPassword such that the modal below will open when type is noPassword
    const isModalOpen = isOpen && type === "noPassword"

    return (
        <Dialog open={isModalOpen} onOpenChange={onClose}>
            <DialogContent className="w-[400px] space-y-2">
                <DialogHeader>
                    <DialogTitle className="text-xl">
                        Change password
                    </DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    As there were no password set for this account previously, we have sent an email to {email}. Click the link in the email to set your password. 
                </DialogDescription>
            </DialogContent>
        </Dialog>
    )
}
