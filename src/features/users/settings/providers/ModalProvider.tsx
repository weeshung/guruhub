"use client"

import { useEffect, useState } from "react";

import { ExistingEmailModal } from "@/features/users/settings/modal/ExistingEmailModal";
import { NoPasswordModal } from "@/features/users/settings/modal/NoPasswordModal";
import { PasswordExistModal } from "@/features/users/settings/modal/PasswordExistModal";
import { UpdateEmailModal } from "@/features/users/settings/modal/UpdateEmailModal";


export const ModalProvider = () => {

    const [isMounted, setIsMounted] = useState(false);
    

    useEffect(() => {
        setIsMounted(true)
    }, []);

    if (!isMounted) {
        return null
    }

    return (
        <>
            <ExistingEmailModal/>
            <UpdateEmailModal/>
            <PasswordExistModal/>
            <NoPasswordModal/>
        </>
    )
}