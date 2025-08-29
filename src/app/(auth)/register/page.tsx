"use client"

import { useState } from "react";

import { OAuth } from "@/features/auth/components/OAuth";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { ValidateMailForm } from "@/features/auth/components/ValidateMailForm";

import { Divider } from "@/app/(auth)/_components/Divider";
import { Footer } from "@/app/(auth)/_components/Footer";
import { LoginRegisterHeader } from "@/app/(auth)/_components/LoginRegisterHeader";

export default function RegisterPage () {
    //state to handle email input by user.
    //changes in email state allows verification field to be displayed
    const [isEmail, setIsEmail] = useState<string>("");

    //state to handle email verification
    //verified email allows register form to be displayed
    const [isVerify, setIsVerify] = useState<boolean>(false);
    
    //function to set email state
    //email handler for children component for state control
    const handleEmailState = (email: string) => {
        setIsEmail(email)
    }    

    //function to set verification state
    //verfication handler for children component for state control
    const handleVerifyState = (verify: boolean) => {        
        setIsVerify(verify)
    }

    return ( 
        <>
            <div className="bg-background w-[400px] rounded-3xl px-8 py-10 space-y-6">
                <LoginRegisterHeader title="Create your account" />                
                {!isVerify ? (
                    <>
                        <OAuth />
                        <Divider />
                        <ValidateMailForm 
                            handleEmailState={handleEmailState} 
                            handleVerifyState={handleVerifyState}
                            isEmail={isEmail}
                        />
                        <Footer 
                        label="Have an account?"
                        label2="Sign in"
                        href="/login"
                        />
                    </>
                ):(
                    <RegisterForm
                        isEmail={isEmail}
                    />
                )}                
            </div>
        </>        
     );
}
