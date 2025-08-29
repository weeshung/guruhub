"use client"

import { redirect } from "next/navigation"

import { useXSession } from "@/providers/XSessionProvider"
import { Skeleton } from "@/components/ui/skeleton"

import { EmailField } from "@/features/users/settings/components/EmailField"
import { NameField } from "@/features/users/settings/components/NameField"
import { PasswordField } from "@/features/users/settings/components/PasswordField"
import { ModalProvider } from "@/features/users/settings/providers/ModalProvider"

export default function SettingsAccountPage() {
    //deconstruct session and loading data from self written context
    //walkaround for authjs since their session context does not update on initial login
    //can remove it once its fixed
    const { session, loading } = useXSession()

    //loading state to handle client side rendering
    //loading.tsx only handles server side rendering
    if (loading) {
        return <Skeleton className="w-[500px] h-[320px] mt-6 bg-muted"/>
    }

    //redirect to login page if user not logged in
    if(!session || !session.user) {
        redirect("/login")
    }
    
    return (
        <>
            <ModalProvider />
            <div className="flex flex-col space-y-6 max-w-[500px] p-6 allside-shadow">
                <h1 className="text-xl font-semibold">Account</h1>
                <EmailField user={session.user} />
                <NameField user={session.user} />
                <PasswordField user={session.user} />
            </div>
        </>
    )
}