"use client"

import * as z from "zod"
import { useForm, Controller  } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Earth, Lock } from "lucide-react";
import { 
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage 
} from "@/components/ui/form"
import { Input } from "@/components/ui/input";
import { QuestionSchema } from "@/features/questions/schema";
import { useState, useTransition } from "react";
import { FormError } from "@/components/auth-user/FormError";
import { Button } from "@/components/ui/button";
import Editor from "@/features/questions/components/Editor";




export const QuestionForm = () => {
    //state to handle and display caught execeptions
    const [error, setError] = useState<string | undefined>("");
    const [isRichText, setIsRichText] = useState(false);
    //give low priority to state updates such that it does not block all other high priority updates
    const [isPending, startTransition] = useTransition();

    const form = useForm<z.infer<typeof QuestionSchema>>({
        resolver: zodResolver(QuestionSchema),
        defaultValues:{
            title: "",
            type: "public",
            description: "",
            offerType: "bounty",
            price: 0
        },
        mode: "onChange"
    })

    const { control, handleSubmit, setValue, watch } = form;
    const rewardValue = watch("offerType")
    
    const toggleEditor = () => {
        setIsRichText(!isRichText);
      };
    
      const handleMarkdownChange = (markdown: string) => {
        setValue('description', markdown);  // Update form field value
      };
    
      const handleRichTextChange = (value: string) => {
        setValue('description', value);  // Update form field value
      };

    return (
        <>
            <Form {...form}>
                <form
                onSubmit={() => {}} 
                    className="space-y-4"
                >
                    <div className="space-y-2">
                        <FormField 
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Title</FormLabel>
                                    <FormControl>
                                        <Input
                                            className="w-[400px]"
                                            disabled={isPending}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="type"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Privacy Setting</FormLabel>
                                    <FormControl>
                                        <button
                                            onClick={() => field.onChange(field.value === "public" ? "private" : "public")} // Toggle state
                                            className="relative flex items-center h-8 w-20 rounded-full transition-colors bg-foreground"
                                            aria-label="Toggle switch"
                                            type="button" // Prevent form submission on click
                                        >
                                        <span
                                            className={`absolute w-6 h-6 bg-background rounded-full transition-transform ${
                                            field.value === "private" ? "translate-x-[52px]" : "translate-x-1"
                                            }`}
                                        />
                                        {field.value === "private" ? (
                                            <>
                                            <div className="text-background font-semibold text-xs ml-2">Private</div>
                                            <Lock
                                                className="absolute left-[56px] text-foreground"
                                                size={16}
                                            />
                                            </>
                                        ) : (
                                            <>
                                            <div className="text-background font-semibold ml-8 text-xs">Public</div>
                                            <Earth
                                                className="absolute left-[7px] text-foreground"
                                                size={16}
                                            />
                                            </>
                                        )}
                                        </button>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField 
                            control={form.control}
                            name="offerType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Reward</FormLabel>
                                    <FormControl>
                                        <div className="flex flex-row gap-4">
                                            <Button
                                                className={`${field.value === "bounty" && "brightness-75"}`} 
                                                onClick={() => field.onChange("bounty")}
                                                type="button"
                                            >
                                                bounty
                                            </Button>
                                            <Button
                                                className={`${field.value === "free" && "brightness-75"}`}  
                                                onClick={() => field.onChange("free")}
                                                type="button"
                                            >
                                                free
                                            </Button>                                            
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        {rewardValue === "bounty" && (
                            <FormField 
                            control={form.control}
                            name="price"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Price</FormLabel>
                                    <FormControl>
                                        <Input                                           
                                            className="w-[400px]"
                                            prefix="asdasdsadasdasdsad"
                                            disabled={isPending}
                                            {...field}
                                        />                                        
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        )}                                                
                    </div>
                    <div className="mb-4">
        <label className="block text-sm font-medium">description</label>
        
      </div>
                    <FormError message={error} />
                    <Button
                        type="submit"
                        //button is being used for both email validation and verification code validation
                        //using custom function to check email format is used for the initial email validation
                        //using form fields to meet zod schema requirement is used for subsequent verification code validation
                        disabled={isPending} 
                        className="w-full text-xs font-semibold"
                    >
                        Submit
                    </Button>
                </form>

            </Form>            
            <Editor />
        </>
    )
}
