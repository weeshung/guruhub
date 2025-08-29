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

export const SidebarDropdown = () => {
    //retrieve current url
    const pathname = usePathname()
    return (
    <div className="absolute top-[56px] left-0 border-t border-border w-[172px] bg-background h-screen rounded-xs allside-shadow">
        <div className="flex flex-col ml-3 w-40 pt-4 font-sans text-sm">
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
