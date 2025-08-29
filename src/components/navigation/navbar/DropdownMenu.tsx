import { LogOutIcon, SettingsIcon } from 'lucide-react'
import Link from 'next/link'

import { UserAvatar } from '@/components/UserAvatar'

import { logout } from '@/features/auth/actions/logout'

type Props = {
    toggleDropdown: () => void
    imageUrl?: string | null
}

export const DropdownMenu = ({ 
    toggleDropdown,
    imageUrl
}: Props) => {
    
    const onClick = () => {
        logout()        
    }

    return (
    <div className="absolute bg-background dark:bg-secondary rounded-b-md overflow-hidden top-[46px] right-0 w-64 flex flex-col justify-center allside-shadow">
        <Link onClick={toggleDropdown} href="/settings/profile" className="flex items-center gap-x-4 py-4 pl-5 text-sm hover:bg-secondary dark:hover:brightness-[1.3]">
            <UserAvatar imageUrl={imageUrl} /> Profile
        </Link>
        <Link onClick={toggleDropdown} href="/settings/account" className="flex items-center gap-x-4 py-4 pl-5 text-sm hover:bg-secondary dark:hover:brightness-[1.3]">
            <SettingsIcon strokeWidth={1} className="size-6 mr-2" /> Settings
        </Link>
        <div onClick={onClick} className="flex items-center gap-x-4 py-4 pl-5 text-sm hover:bg-secondary dark:hover:brightness-[1.3] cursor-pointer">
            <LogOutIcon strokeWidth={1} className="size-6 mr-2" /> LogOut
        </div>
    </div>
    )
}
