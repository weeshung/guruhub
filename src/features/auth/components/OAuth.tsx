//Used by LoginPage, RegisterPage

"use client"

import { signIn } from "next-auth/react"
import { FaFacebook } from "react-icons/fa"
import { FcGoogle } from "react-icons/fc"

import { DEFAULT_LOGIN_REDIRECT } from "@/auth/route.config"
import { Button } from "@/components/ui/button"

export const OAuth = () => {
    //Authjs OAuth sign in helper
    //details of the providers are in auth-config.ts
    const oAuth = (provider: "google" | "facebook") => {
        signIn(provider, {
            callbackUrl: DEFAULT_LOGIN_REDIRECT
        })
    }
    return (
        <>
            <Button
                onClick={() => oAuth("facebook")} 
                variant="outline" 
                className="w-full flex justify-start mb-2 p-2 h-10 space-x-4"
            >
                <FaFacebook size={20} fill="#0866ff" className="ml-5"/>
                <span>Continue with Facebook</span>
            </Button>

            <Button
                onClick={() => oAuth("google")}  
                variant="outline" 
                className="w-full flex justify-start mb-2 p-2 h-10 space-x-4"
            >
                <FcGoogle size={20} className="ml-5"/>
                <span>Continue with Google</span>
            </Button>
        </>
    )
}
