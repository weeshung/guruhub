"use client"

import { redirect } from "next/navigation"

import { useXSession } from "@/providers/XSessionProvider"
import { Skeleton } from "@/components/ui/skeleton"

import { AvatarSection } from "@/features/users/profile/components/AvatarSection"
import { InfoSection } from "@/features/users/profile/components/InfoSection"



export default function SettingsProfilePage() {
    //deconstruct session and loading data from self written context
    //walkaround for authjs since their session context does not update on initial login
    //can remove it once its fixed
    const { session, loading } = useXSession()
    
    //loading state to handle client side rendering
    //loading.tsx only handles server side rendering 
    if (loading) {
    return (
        <Skeleton className="w-[500px] h-[620px] mt-6 bg-muted flex-col p-10">
            <Skeleton className="rounded-full size-[200px] mx-auto mb-16 bg-foreground/10" />
            <Skeleton className="rounded-md h-[40px] w-[400px] mx-auto mb-8 bg-foreground/10" />
            <Skeleton className="rounded-md h-[160px] w-[400px] mx-auto bg-foreground/10" />
        </Skeleton>
    )}

    //redirect to login page if user not logged in
    if(!session || !session.user) {
        redirect("/login")
    }
    
    return (
    <div className="flex flex-col max-w-[500px] p-6 allside-shadow">
        <h1 className="text-xl font-semibold mb-5">Profile</h1>
        <AvatarSection user={session?.user} />
        <InfoSection user={session?.user} />
    </div>
    )
}