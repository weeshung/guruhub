"use client"

import { useEffect, useState } from "react"
import { Loader } from "lucide-react"
import { useSearchParams } from "next/navigation"

import { validateToken } from "@/features/auth/actions/validate-token"
import { LinkExpiredForm } from "@/features/auth/components/LinkExpiredForm"
import { PasswordForm } from "@/features/auth/components/PasswordForm"

import { PasswordHeader } from "@/app/(auth)/_components/PasswordHeader"

export default function ResetPasswordPage () {
    //nextjs hook to read current URL string
    const searchParams = useSearchParams()

    //retrieve values of token in the url string eg ?token=xxxxx. xxxx is being retrieved
    const token = searchParams.get("token")

    //state to handle and display caught execeptions
    const [error, setError] = useState<string | undefined>(undefined)

    //state to handle loading state when the side effect below validates the token
    const [loading, setLoading] = useState<boolean>(true);

    //side effect that trigger on page initial load to validate the token in the url
    useEffect(() => { 
        const checkExpires = async() => {            
            await validateToken(token)
                .then(() => {
                    setLoading(false)
                    setError("") //empty error will direct user to password page
                })
                .catch(error => {
                    setLoading(false)
                    setError(error.message) //error means user has to resend token link
                })
        }
        checkExpires()
    });

    if (loading) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <Loader className="h-6 w-6 text-muted-foreground animate-spin"/>
            </div>
        )
    } else {
        return (
            <>
                {error === "" &&
                    <div className="bg-background w-[400px] rounded-3xl px-8 py-10 space-y-4"> 
                        <PasswordHeader label="Reset" />
                        <PasswordForm />
                    </div>
                }
                {error && <LinkExpiredForm error={error} /> }                                      
            </>
        )
    }
} 
