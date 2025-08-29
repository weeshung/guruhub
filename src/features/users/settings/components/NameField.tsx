"use client"

import * as z from "zod";
import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { SpinLoading } from "respinner"
import { useSession } from "next-auth/react";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { 
    Form, 
    FormControl, 
    FormField, 
    FormItem, 
    FormLabel, 
    FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import { UpdateNameSchema } from "@/features/users/settings/schema";
import { updateName } from "@/features/users/settings/actions/update-name";
import { User } from "@prisma/client";

export const NameField = ( { user }: { user: User  }) => {

    //deconstruct update handler from useSession
    //session data can be updated after database is updated
    const { update } = useSession()

    //give low priority to state updates such that it does not block all other high priority updates
    const [isPending, startTransition] = useTransition()

    //state to detect name change before enabling the update button
    const [nameChange, setNameChange] = useState<boolean>(false);
    
    //Using react useForm hooks to manage form fields validation with zod schemas and form fields state management
    const nameForm = useForm<z.infer<typeof UpdateNameSchema>>({
        resolver: zodResolver(UpdateNameSchema),
        defaultValues:{
            name: ""
        }
    })

    //deconstruct handler for form fields state
    //in this case, the name field is needed
    const { setValue } = nameForm

    //side effect to amend the name field state to ensure it is align with the updated user name
    //since input fields can't be controlled, this method allows the default value for name to match user name
    useEffect(() => {
        if (user?.name && nameForm.getValues("name") !== user.name) {
            setValue("name", user.name)
        }
    }, [user, setValue, nameForm])

    //input name change handler that enable the update button whenever a name change is detected 
    const handleInputChange = (value: string) => {
        if (!user.name) {
            if (value) {
                setNameChange(true)
            } else {
                setNameChange(false)
            }

        } else {
            if (value !== user.name) {
                setNameChange(true)
            } else {
                setNameChange(false)
            }
        }
        
    }
    
    //update name
    const nameSubmit = (values: z.infer<typeof UpdateNameSchema>) => {
        startTransition(() => {
            if(user.email) {
                updateName(values)
                    .then((response) => {
                        toast.success(response)                        
                        update() //update the session data
                        setNameChange(false) //update button is disabled until name change is detected again
                    })
                    .catch(error => {
                        toast.error(error.message)
                    })
            } else {
                toast.error("Unauthorized")
            }
        })
    }


    return (
        <Form {...nameForm}>
                <form
                    onSubmit={nameForm.handleSubmit(nameSubmit)} 
                    className="space-y-3 flex justify-between items-center"
                >
                    <FormField 
                        control={nameForm.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-sm text-muted-foreground font-semibold">Name</FormLabel>
                                <FormControl>
                                    <Input
                                        disabled={isPending}
                                        className="text-sm w-72 h-9 focus-visible:ring-blue-500"
                                        {...field}
                                        onChange={(e) => {
                                            field.onChange(e);
                                            handleInputChange(e.target.value);
                                        }} //detecting input change with name change handler                                        
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    {isPending ?                         
                        //handles the loading state while name is updated in the database and session data
                        <SpinLoading borderRadius={2} count={10} barHeight={5} barWidth={2} fill="#3b82f6" size={20} className="mr-8" />
                                                
                    : 
                        <Button
                            type="submit"
                            disabled={isPending || !nameChange} //disable button if no name change is detected
                            variant="link2" 
                            className="font-semibold text-blue-500"
                        >
                            Update  
                        </Button>
                    }
                    
                </form>
            </Form>
    )
}
