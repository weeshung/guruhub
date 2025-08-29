"use client"

import { usePathname } from "next/navigation"

import { Separator } from "@/components/ui/separator"

import { HeaderItem } from "@/app/(root)/(protected)/settings/_components/HeaderItem"


export const Header = () => {
    const pathname = usePathname()

    const routes = [
        {
            label: "Account",
            href: "/settings/account"
        },
        {
            label: "Profile",
            href: "/settings/profile"
        }
    ]
    return (
        <div className="mb-6">
            <div className="flex">
                {routes.map((route) => (
                    <HeaderItem
                        key={route.label} 
                        label={route.label}
                        href={route.href}
                        isActive={pathname === route.href}
                    />
                ))}
            </div>
            <Separator className="w-full bg-border"/>
        </div>
    )
}
