import NextAuth from "next-auth";
import crypto from "crypto"

import { PrismaAdapter } from "@auth/prisma-adapter"
import authConfig from "@/auth/auth.config"

import { db } from "@/lib/db";
import { getUserById } from "@/lib/userHelper";


export const { handlers, auth, signIn, signOut } = NextAuth({
    pages: {
      signIn: "/login",
      error: "/error"      
    },
    events: {
      async linkAccount({ user }) {
        await db.user.update({
          where: { id: user.id },
          data: { 
            username: user.email?.substring(0, user.email.indexOf("@")) + crypto.randomInt(100_000, 1_000_000).toString()
            }
          })
        }
      },
    callbacks: {
        async jwt({ token }) {
            return token
          },
        async session ({ token, session }){
          if(!token.sub) return session
          const existingUser = await getUserById(token.sub)
          if(!existingUser) return session
          if (session.user) {
            session.user.username = existingUser.username
            session.user.name = existingUser.name
            session.user.email = existingUser.email
            session.user.id = existingUser.id
            session.user.image = existingUser.image
            session.user.bio = existingUser.bio
          }

          return session
        }
    },
    adapter: PrismaAdapter(db),
    trustHost: true,
    session: { strategy: "jwt" },
    ...authConfig
  })