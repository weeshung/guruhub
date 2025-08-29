import bcrypt from "bcryptjs"
import Credentials from "next-auth/providers/credentials"
import Facebook from "next-auth/providers/facebook"
import Google from "next-auth/providers/google"
import type { NextAuthConfig } from "next-auth"

import { getUserByEmail } from "@/lib/userHelper"
import { LoginSchema } from "@/features/auth/schema"
import { catchError } from "@/lib/utils"
import { GenericError } from "@/lib/errorClass"


export default { 
    providers: [
        //Google OAuth credentials 
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
        //Facebook OAuth credentials
        Facebook({            
            clientId: process.env.FACEBOOK_CLIENT_ID!,
            clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
        }),
        Credentials({
            async authorize(credentials) {
                const validatedFields = LoginSchema.safeParse(credentials)

                if(validatedFields.success) {
                    const { email, password } = validatedFields.data

                    const [userError, user] = await catchError(getUserByEmail(email))
                    
                    //handle exception when database failed to retrieve user
                    if (userError) {
                        throw new GenericError(userError)
                    }

                    if(!user || !user.password) return null
                    
                    const [passwordMatchError, passwordMatch] = await catchError(bcrypt.compare(
                        password,
                        user.password
                    ))
                    
                    //handle exception when bcrypt library function failed perform matching of password 
                    if (passwordMatchError) {
                        throw new GenericError(passwordMatchError)
                    }

                    if(passwordMatch) return user                    
                }
                return null
            }
        })
    ],
    logger: {
        error: (error) => {
          // Suppress only CredentialsSignin error
          if (error.message.includes("CredentialsSignin")) {
            return;
          }
          console.error(error); // Log other errors
        },
      },
 } satisfies NextAuthConfig