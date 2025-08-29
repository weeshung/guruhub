"use client"

import * as z from "zod";
import { useEffect, useState, useTransition } from "react";
import { UploadIcon } from "lucide-react";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { User } from "@prisma/client";
import { zodResolver } from "@hookform/resolvers/zod";


import { catchError } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UserAvatar } from "@/components/UserAvatar";
import { FormError } from "@/components/auth-user/FormError";

import { UserProfileSchema } from "@/features/users/profile/schema";
import { signedURL, updateImageURL } from "@/features/users/profile/actions/s3-upload";

export const AvatarSection = ({ user }: { user: User  }) => {
    //deconstruct update handler from useSession
    //session data can be updated after database is updated
    const { update } = useSession()

    //state to handle and display caught execeptions
    const [error, setError] = useState<string | undefined>("");

    //give low priority to state updates such that it does not block all other high priority updates
    const [isPending, startTransition] = useTransition();

    //Using react useForm hooks to manage form fields validation with zod schemas and form fields state management    
    const fileForm = useForm<z.infer<typeof UserProfileSchema>>({
        resolver: zodResolver(UserProfileSchema),
    });

    //generate SHA256 for the image. SHA256 is a unique number for an image.
    // No same image has the same SHA256
    //the reason why this function is run on the client side because file is not serializable
    //TODO error handling reporting can be done in the future to log the error to an api error logger
    //Only error logging is done without throwing any error as checksum is not critical for uploading image URL
    const computeSHA256 = async (file: File) => {
       
        const [bufferError, buffer] = await catchError(file.arrayBuffer())
        
        if (bufferError) {
            console.log("Error occured on file.arrayBuffer:", bufferError)
        }
        if (buffer) {
            const [hashBufferError, hashBuffer] = await catchError(crypto.subtle.digest("SHA-256", buffer))
            if (hashBufferError) {
                console.log("Error occured on file hash buffer:", hashBufferError)
            }
            if (hashBuffer) {
                const hashArray = Array.from(new Uint8Array(hashBuffer))
                const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("")
                return hashHex
            }
        }      
    }
    
    //upload image to aws s3 and update image url in database
    const onSubmit = (data: z.infer<typeof UserProfileSchema>) => {
        startTransition(async () => {
            const file = data.file
            const [checksumError, checksum] = await catchError(computeSHA256(file))
            //error logging for generating checksum
            if (checksumError) {
                console.log("Error occured while computing SHA256 for image:", checksumError)
            }
            signedURL({fileType: file.type, fileSize: file.size, checksum})
                .then(async (url) => {
                    try {
                        //sending a put request to the signurl with the file info
                        await fetch(url, {
                            method: "PUT",
                            headers: {
                                "Content-Type": file.type,
                            },
                                body: file,
                        });
                        //upload s3 imageurl to database
                        updateImageURL(url.split("?")[0])
                            .then((response) => {
                                update()
                                toast.success(response)                                
                            })
                            .catch(error => {
                                setError(error.message)
                            })                        
                    } catch {
                        setError("Error occurred during file upload")
                    }

                })
                .catch(error => {
                    setError(error.message)
                })        
        })
    }

    //handle change in image file to reflect the latest uploaded image
    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]                     
        if (file instanceof File) {
            fileForm.setValue("file", file);
            await fileForm.handleSubmit(onSubmit)();            
        }        
    };


    //handles change in fileinput/image url
    const triggerFileInput = () => {
        const fileInput = document.getElementById("fileInput");
        if (fileInput) {
        fileInput.click();
        }
    };

    //clears error when file is undefined for File input
    //handles error occuring when initially invalid file is submitted
    //subsequently if user try to upload file but hit cancel
    //the change from invalid file to undefined file will trigger zod validation resulting in error message
    useEffect(() => {
        
        if (!fileForm.getValues("file")) {
            fileForm.clearErrors()
        }      
    }, [fileForm]);


    return (
        <>
            <h2 className="font-semibold underline">Avatar</h2>
            <div className={`flex relative ${error !== "" ? "items-end" : "items-center space-x-[54px]"}`}>
                <div className="flex flex-col justify-center">                
                    <UserAvatar 
                        size="lg" 
                        imageUrl={user.image} 
                        className="rounded-full"
                    />
                </div>
                <div className="flex justify-center items-center">
                    <Form {...fileForm}>
                        <form className="space-y-4 flex flex-col mb-5 mr-10 justify-center items-center">
                            <FormField
                                control={fileForm.control}
                                name="file"
                                render={({ field }) => {
                                return (
                                    <FormItem>
                                        <FormControl>
                                            <div>
                                                <Input
                                                    id="fileInput"
                                                    disabled={isPending}
                                                    type="file"
                                                    className="hidden"
                                                    onChange={(e) => {
                                                        field.onChange(e)
                                                        handleFileChange(e)
                                                    }}
                                                    ref={field.ref}
                                                />  
                                                <Button
                                                    type="button"
                                                    disabled={isPending} 
                                                    variant="outline"
                                                    className="text-xs font-semibold basis-3/4" 
                                                    onClick={triggerFileInput}
                                                >
                                                    <UploadIcon strokeWidth={2} className="mr-1 size-5"/>Upload
                                                </Button>
                                            </div>
                                        </FormControl>
                                        <FormMessage 
                                            className="text-xs font-bold absolute right-4 bottom-10 w-[220px]"
                                        />                                                               
                                    </FormItem>
                                );
                                }}
                            />
                            <FormError message={error} className="w-[210px]"/>
                        </form>                
                    </Form>
                </div>            
            </div>
        </>
    );
};
