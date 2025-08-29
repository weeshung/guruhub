"use client"

import * as z from "zod"
import { ChangeEvent, useState, useTransition } from "react";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User } from "@prisma/client";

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
import { Textarea } from "@/components/ui/textarea";

import { updateInfo } from "@/features/users/profile/actions/update-user-info";
import { UserInfoSchema } from "@/features/users/profile/schema";

export const InfoSection = ({ user }: { user: User  }) => {
    //deconstruct update handler from useSession
    //session data can be updated after database is updated
    const { update } = useSession()

    //state to handle and display caught execeptions
    const [error, setError] = useState<string | undefined>("");

    //give low priority to state updates such that it does not block all other high priority updates
    const [isPending, startTransition] = useTransition();
   
    //Using react useForm hooks to manage form fields validation with zod schemas and form fields state management
    const form = useForm<z.infer<typeof UserInfoSchema>>({
        resolver: zodResolver(UserInfoSchema),
        defaultValues:{
            username: user.username || undefined,
            bio: user.bio || undefined
        },
        mode: "onChange"
    })

    //limit bio text to 200
    const maxLength = 200

    //detect change in bio input field
    const bioValue = form.watch("bio", "");

    //handle text change
    const handleTextareaChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
        form.setValue('bio', event.target.value);
    };

    //update username and info
    const submitClick = (values: z.infer<typeof UserInfoSchema>) => {
        setError("")
        startTransition(() => {
            updateInfo(values)
                .then((response) => {
                    toast.success(response)
                    update()
                })
                .catch(error => {
                    toast.error(error.message)
                })
        })
    }
    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(submitClick)} 
                className="space-y-4"
            >
                <div className="space-y-2">
                    <FormField 
                        control={form.control}
                        name="username"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Username</FormLabel>
                                <FormControl>
                                    <Input
                                        disabled={isPending}
                                        className="focus-visible:ring-blue-500"
                                        {...field}                                         
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField 
                        control={form.control}
                        name="bio"                            
                        render={({ field }) => (
                            <FormItem className="">
                                <FormLabel>Bio</FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <Textarea 
                                            disabled={isPending}
                                            placeholder="Give a brief description of yourself"
                                            maxLength={maxLength}
                                            className="h-[140px] focus-visible:ring-blue-500"
                                            {...field}
                                            onChange={handleTextareaChange}
                                        />
                                        <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">
                                            {bioValue ? bioValue.length : 0}/{maxLength}
                                        </div>
                                    </div>                                                                      
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <FormError message={error} />
                <div className="flex justify-end">
                    <Button
                        type="submit"
                        disabled={isPending || !form.formState.isValid}
                        className="w-28 text-xs font-semibold bg-blue-500"
                    >
                        Save
                    </Button>
                </div>
            </form>
        </Form>
    )
}
