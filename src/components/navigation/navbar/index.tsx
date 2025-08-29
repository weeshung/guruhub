import Image from "next/image"
import Link from "next/link"
import { Hanken_Grotesk } from "next/font/google"

import { SidebarAction } from "@/components/navigation/navbar/SidebarAction";
import { ThemeToggle } from "@/components/navigation/navbar/ThemeToggle";
import { Action } from "@/components/navigation/navbar/action";


const font = Hanken_Grotesk(
    { subsets: ["latin"],
        weight: ["800"]
     }
);

export const Navbar = () => {

    return (
        <nav className="z-50 fixed bg-background top-0 w-full border-b border-border">
            <div className="max-w-screen-xl h-14 mx-auto flex justify-between items-center">
                <div className="flex">
                    <SidebarAction />
                    <Link href="/" className="md:ml-3 flex space-x-1">
                        <Image 
                            src="/logo.svg"
                            alt="Logo"
                            width={30}
                            height={30}
                        />
                        <span className={`
                            hidden md:block
                            ${font.className} font-bold text-xl
                        `}
                        >
                            GuruHub
                        </span>
                    </Link>
                </div>                                
                <div className="mr-3 flex space-x-2">
                    <ThemeToggle />                
                    <Action />
                </div>
            </div>
        </nav>
    )
}
