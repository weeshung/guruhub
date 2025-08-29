import { LucideIcon } from "lucide-react"
import Link from "next/link"

type Props = {
    icon: LucideIcon
    label: string
    href: string
    isActive: boolean
}

export const SidebarItem = ({
    icon: Icon,
    label,
    href,
    isActive
}:Props) => {  
    return (
        <Link href={href} className={`flex justify-start p-2 gap-x-2 items-center rounded-sm ${isActive ? "bg-secondary hover:bg-secondary" : "hover:bg-secondary/50"}`}>
            <Icon strokeWidth={2} className="size-5"/>
            <span>{label}</span>
        </Link>
    )
}
