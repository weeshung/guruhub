import Link from "next/link"

type Props = {
    label: string,
    label2: string,
    href: string
}

export const Footer = ( {
    label,
    label2,
    href
}: Props) => {
    return (
        <div className="flex space-x-1 items-center">
            <p className="text-sm text-muted-foreground">{label}</p>
            <Link href={href} className="text-blue-600 text-sm hover:underline">{label2}</Link>
        </div>
    )
}
