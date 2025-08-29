import Link from "next/link"

type Props = {
    label: string
    href: string
    isActive: boolean
}

export const HeaderItem = ({
    label,
    href,
    isActive
}: Props) => {
    return (
        <Link 
            href={href} 
            className={`py-3 px-6 text-sm font-semibold 
                ${isActive ? "border-b-4 border-blue-500"
                    : "text-muted-foreground font-bold hover:text-foreground"
                }
            `}
        >
            {label}
        </Link>
    )
    }
