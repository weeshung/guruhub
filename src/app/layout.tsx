import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/auth";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import XSessionProvider from "@/providers/XSessionProvider";


const font = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "GuruHub",
    description: "Monetize your knowledge, receive high quality answers",
icons: [
    {
        url:"/logo.svg",
        href: "/logo.svg",
    }
    ]
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const session = await auth()

    //dark:bg-[#151f27]
return (
    <SessionProvider session={session}>
        <XSessionProvider propsData={session}>
            <html lang="en" suppressHydrationWarning>
                <body className={`${font.className}
                bg-background`}>
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="light"
                    >
                        <Toaster richColors toastOptions={{}} />                        
                            {children}
                    </ThemeProvider>
                </body>
            </html>
        </XSessionProvider>
    </SessionProvider>
);
}
