//Used by RegisterPage

"use client"

import * as z from "zod"
import { useState, useTransition } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useForm } from "react-hook-form";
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

import { RegisterSchema } from "@/features/auth/schema";
import { register } from "@/features/auth/actions/register";

//email state from parent component RegisterPage
//Use for creation of user credentials together with username and password
type Props = {
    isEmail: string
}

export const RegisterForm = ( {isEmail }: Props) => {
    //state to handle and display caught execeptions
    const [error, setError] = useState<string | undefined>("");

    //give low priority to state updates such that it does not block all other high priority updates 
    const [isPending, startTransition] = useTransition();  
    
    //state to handle showing or hiding password
    const [showPassword, setShowPassword] = useState(false);

    //this function resets the state of caught exception when triggered.
    //Use on input fields to reset the error when input fields changes to enhance user exeperience since error is message is cleared.
    const handleChange = () => {
        if (error !== "") {
            setError(undefined);
        }
    };

    //Using react useForm hooks to manage form fields validation with zod schemas and form fields state management
    const registerForm = useForm<z.infer<typeof RegisterSchema>>({
        resolver: zodResolver(RegisterSchema),
        defaultValues:{
            username: "",
            password: ""
        },
        mode: "onChange"
    })

    //function to trigger register server action once user inputs their credentials. Only for account creation via credentials
    const createClick = (values: z.infer<typeof RegisterSchema>) => {
        setError("")
        startTransition(() => {
            register(values, isEmail)
                .then(() => {                    
                })
                .catch(error => {
                    setError(error.message)
                })
        })
    }

    //function to toggle the state of showing password
    const togglePasswordVisibility = () => setShowPassword(!showPassword)

    return (
        <>
            <Form {...registerForm}>
                <form onSubmit={registerForm.handleSubmit(createClick)} className="space-y-4">
                    <div className="space-y-2">
                        <FormField 
                            control={registerForm.control}
                            name="username"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Username</FormLabel>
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
                            control={registerForm.control}
                            name="password"                            
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input
                                            disabled={isPending}
                                            type={showPassword ? "text" : "password"} //type text shows password while password type hides
                                            {...field}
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
                        disabled={isPending || !registerForm.formState.isValid}
                        className="w-full text-xs font-semibold"
                    >
                        CREATE ACCOUNT
                    </Button>
                </form>
            </Form>    
        </>
    )           
}
