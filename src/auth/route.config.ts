//An array of routes that are accessible to the public. For login and logout users

export const protectedRoutes = [
    "/settings/account",
    "/settings/profile"
];

//An array of routes that are used for authentication. only for log out users

export const authRoutes = [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
]

//The prefix for API authentication routes

export const apiAuthPrefix = "/api/auth"

//default redirect path after logging in

export const DEFAULT_LOGIN_REDIRECT = "/"