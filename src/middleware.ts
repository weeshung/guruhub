import NextAuth from "next-auth"
import authConfig from "@/auth/auth.config"
import { 
    DEFAULT_LOGIN_REDIRECT,
    apiAuthPrefix,
    authRoutes, 
    protectedRoutes
} from "./auth/route.config"

const  { auth } = NextAuth(authConfig)

export default auth((req) => {
    const { nextUrl } = req
    const isLoggedIn = !!req.auth

    const isApiAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix)
    const isProtectedRoute = protectedRoutes.includes(nextUrl.pathname)
    const isAuthRoute = authRoutes.includes(nextUrl.pathname)

    //protect api route by returning nothing to any request
    if(isApiAuthRoute) {
        return
    }

    //for authentication routes like login etc, user will redirect to main page for they are already login
    if (isAuthRoute) {
        if (isLoggedIn) {
            return Response.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nextUrl))
        }
        return
    }

    //redirect non login users from protected routes and redirect them to login page
    if (!isLoggedIn && isProtectedRoute) {
        return Response.redirect(new URL("/login", nextUrl))
    }

    return
})

export const config = {
    matcher: ["/((?!.+\\.[\\w]+$|_next).*)","/","/(api|trpc)(.*)"]
}