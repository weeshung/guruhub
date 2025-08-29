//Used by LoginPage

"use client"

import * as z from "zod";
import { useEffect, useState, useTransition } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { redirect, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import { 
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage 
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormError } from "@/components/auth-user/FormError";

import { LoginSchema } from "@/features/auth/schema";
import { login } from "@/features/auth/actions/login";

export const LoginForm = () => {
    //state to handle and display caught execeptions
    const [error, setError] = useState<string | undefined>("");

    //give low priority to state updates such that it does not block all other high priority updates 
    const [isPending, startTransition] = useTransition();

    //state to handle showing or hiding password                         
    const [showPassword, setShowPassword] = useState(false);

    //nextjs hook to read current URL string
    const searchParams = useSearchParams()

    //retrieve values of error in the url string eg ?error=xxxxx. xxxx is being retrieved
    const paramError = searchParams.get('error')

    //handle OAuth error like OAuthAccountNotLinked when account was already created by the user using credentials or other OAuth providers. 
    //Manage the caught exception to display user-friendly message
    useEffect(() => {
        if(paramError) {
            switch (paramError) {
                case "OAuthAccountNotLinked":
                    setError("An account with this email is already registered using a different sign-in method. Please log in with your original method or reset your password if needed.")
                break;
                default:
                    setError("Authentication Failed. Please try again")
            }
        }
    }, [paramError]);
    
    //Authjs has a bug that creates NEXT_REDIRECT error whenever account is signIn even though the signIn works. This hook resets the state of caught exeception.
    //Can be remove once Authjs fixed the bug
    useEffect(() => {
        if (error === "NEXT_REDIRECT") {
            setError(undefined)
        }
    }, [error]);

    //this function resets the state of caught exception when triggered. It also resets the url back to /login.
    //Eg when OAuth error occur, url will be /login?erorr=xxxxxx. it resets back to /login
    //Use on input fields to reset the error when input fields changes to enhance user exeperience since error is message is cleared.
    const handleChange = () => {
        if (error !== "") {
            setError(undefined);
            if(paramError) {
                redirect("/login")
            }            
        }
    };

    //Using react useForm hooks to manage form fields validation with zod schemas and form fields state management
    const loginForm = useForm<z.infer<typeof LoginSchema>>({
        resolver: zodResolver(LoginSchema),
        defaultValues:{
            email: "",
            password: ""
        },
        mode: "onChange"
    })

    //function to trigger login server action once user inputs their credentials. Only for authentication via credentials
    const loginClick = (values: z.infer<typeof LoginSchema>) => {
        setError("")
        startTransition(() => {
            login(values)
                .catch(error => {
                    setError(error.message)
                })
        })
    }

    //function to toggle the state of showing password
    const togglePasswordVisibility = () => setShowPassword(!showPassword)

    return (
        <Form {...loginForm}>
            <form onSubmit={loginForm.handleSubmit(loginClick)} className="space-y-4">
                <div className="space-y-2">
                    <FormField 
                        control={loginForm.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input
                                        disabled={isPending}                                                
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
                        control={loginForm.control}
                        name="password"                            
                        render={({ field }) => (
                            <FormItem className="">
                                <FormLabel>
                                    <div className="flex justify-between">
                                        <p>Password</p>
                                        <Link href="/forgot-password" className="text-blue-600 text-xs hover:underline">Forgot password?</Link>
                                    </div>
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        disabled={isPending}
                                        type={showPassword ? "text" : "password"}//type text shows password while password type hides it                                              
                                        {...field}
                                        onChange={(e) => {
                                            field.onChange(e)
                                            handleChange()
                                        }}
                                    />                                                                              
                                </FormControl>
                                <div className="absolute">
                                    {showPassword ? (
                                        
                                        <EyeOffIcon
                                            onClick={togglePasswordVisibility}     
                                            color="#9ca3af" 
                                            className="relative top-[-38px] left-[305px] hover:brightness-50 cursor-pointer size-[18px]"
                                        />  
                                    ):(
                                        <EyeIcon 
                                            onClick={togglePasswordVisibility}     
                                            color="#9ca3af" 
                                            size={18} 
                                            className="relative top-[-38px] left-[305px] hover:brightness-50 cursor-pointer"
                                        />
                                    )}
                                </div>                                                                            
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <FormError message={error} />
                <Button
                    type="submit"
                    //disable button when button is triggered or when form fields does not meet the zod schema validation requirements
                    disabled={isPending || !loginForm.formState.isValid}
                    className="w-full text-xs font-semibold"
                >
                    LOG IN
                </Button>
            </form>
        </Form>
    )
}
