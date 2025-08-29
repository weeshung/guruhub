"use server"

import crypto from "crypto"
import { revalidatePath } from "next/cache"

import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"

import { auth } from "@/auth"
import { updateUserImage } from "@/lib/userHelper"
import { catchError } from "@/lib/utils"
import { AwsS3Error, GenericError, ValidationError } from "@/lib/errorClass"

import { ACCEPTED_FILE_TYPES, MAX_UPLOAD_SIZE } from "@/features/users/profile/constants"

//initialize s3 client with credentials
const s3 = new S3Client({
    region: process.env.AWS_S3_REGION!,
    credentials: {
        accessKeyId: process.env.AWS_S3_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_S3_SECRET_ACCESS_KEY!
    }
})

//defined typing for signUrl params
type SignedURLParams = {
    fileType: string
    fileSize: number
    checksum: string | undefined
}

export const signedURL = async ({
    fileType,
    fileSize,
    checksum
}: SignedURLParams) => {
    //check whether user log in
    const session = await auth()
    if (!session) {
        throw new Error ("Unauthorized")
    }

    //check for file types
    if (!ACCEPTED_FILE_TYPES.control.includes(fileType)) {
         throw new ValidationError(ACCEPTED_FILE_TYPES.message)
    }
    
    //check for file size
    if (fileSize >= MAX_UPLOAD_SIZE.control) {
        throw new ValidationError(MAX_UPLOAD_SIZE.message)
    }

    //check for image unique id checksum
    if(!checksum) {
        console.error(`Unable to generate checksum for ${session.user.id}`)
    }

    //generate random number for file url
    const fileName = (bytes = 32) => crypto.randomBytes(bytes).toString("hex")

    //generate s3 input for creating uploading an image
    const putObjectCommand = new PutObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET_NAME!,
        Key: fileName(),
        ContentType: fileType,
        ContentLength: fileSize,
        ChecksumSHA256: checksum,
        Metadata: {
            userId: session.user.id
        }
    })

    //generate signedUrl to upload image which expires in 60 seconds
    const [error, signedURL] = await catchError(getSignedUrl(s3, putObjectCommand, { expiresIn: 60 }))

    //handles exception if something went wrong in generating the signed url
    if (error) {
        throw new AwsS3Error(error)
    }

    //handles exception for no signUrl
    if(!signedURL) {
        throw new AwsS3Error("No signUrl was generated!")
    }

    return signedURL
}


export const updateImageURL = async (newImageUrl: string) => {
    
    //check whether user logs in
    const session = await auth()
    if (!session) {
        throw new Error ("Unauthorized")
    }

    //if image exist in s3, delete it
    if(session.user.image) {
        if(session.user.image.includes("/")) {
            const key = session.user.image.split("/").slice(-1)[0]

            const deleteParams = {
                Bucket: process.env.AWS_S3_BUCKET_NAME!,
                Key: key
            }

            const [error] = await catchError(s3.send(new DeleteObjectCommand(deleteParams)))
            // no error was thrown since deleting imageUrl is not critical
            //error logging is done to trace the issue
            if (!error) {
                new AwsS3Error(error)
            }
        }
    }

    //update database with image url
    const [error] = await catchError(updateUserImage(session.user.id, newImageUrl))

    if (!error) {
        //purge cache to allow revalidation of page from server
        revalidatePath("/settings/profile")
        return "Your avatar is successfully updated"
    } else {
        //handles exception if database unable to update user image url
        throw new GenericError(error)
    }
}