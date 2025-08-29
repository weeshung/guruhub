"use client"

import { MessageCircleQuestion, Tag } from "lucide-react"
import { usePathname } from "next/navigation"

import { SidebarItem } from "@/components/navigation/sidebar/SidebarItem"

const items = [
    {
      title: "Questions",
      url: "/",
      icon: MessageCircleQuestion,
    },
    {
      title: "Tags",
      url: "/tags",
      icon: Tag,
    }
  ]

export const Sidebar = () => {
    //retrieve current url
    const pathname = usePathname()

    return (
    <div className="absolute left-0 ml-3 h-screen w-40 bg-background border-r border-border hidden md:block">
        <div className="fixed flex flex-col w-40 pt-4 font-sans text-sm">
            {items.map((item, i) => (
                <SidebarItem 
                    key ={i}
                    label={item.title}
                    icon={item.icon}
                    href={item.url}
                    isActive={pathname === item.url}
                />
            ))}
        </div>
    </div>
    )
}
