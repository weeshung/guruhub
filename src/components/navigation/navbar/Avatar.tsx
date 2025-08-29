"use client"

import { useEffect, useRef, useState } from "react";

import { UserAvatar } from "@/components/UserAvatar";
import { DropdownMenu } from "@/components/navigation/navbar/DropdownMenu";

type Props = {
    imageUrl?: string | null
}

export const Avatar = ({ imageUrl }: Props) => {

    //handle state of dropdown menu
    const [isOpen, setIsOpen] = useState<boolean>(false);

    //handle changes of dropdown menu that does not require re-render
    const dropdownRef = useRef<HTMLDivElement>(null);

    //function to toggle the dropdown menu
    const toggleDropdown = () => {
        setIsOpen(!isOpen)
    }

    //using ref to detect clicks outside of it and trigger a change in state
    //use ref is use in this case as no re render is needed when tracking the mouse click
    const handleClickOutside = (event: MouseEvent) => {
        //Set state to false when dropdown menu is not showing and the mousedown event is not clicking on the dropdownMenu
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setIsOpen(false);
        }
    }

    useEffect(() => {
        //runs when the component is mounted, since no dependancy array, it only run only after component mounted
        document.addEventListener("mousedown", handleClickOutside);
        
        //return statements in useEffect are cleanup function that only runs after the component unmount
        //no dependancy array means it only run once when component unmount
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        }
    })

    return (
        <div className="relative" ref={dropdownRef}>
            <div 
                onClick={toggleDropdown} 
                className="rounded-full cursor-pointer ring-ring hover:ring-[2px]"
            >
                <UserAvatar imageUrl={imageUrl} />
            </div>
            {isOpen && <DropdownMenu toggleDropdown={toggleDropdown} imageUrl={imageUrl} />}
        </div>
    )
}
