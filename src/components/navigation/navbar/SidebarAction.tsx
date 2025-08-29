"use client"

import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react"

import { useBlurModal } from "@/hooks/use-modal-store";
import { useIsMobile } from "@/hooks/use-mobile";

import { SidebarDropdown } from "@/components/navigation/navbar/SidebarDropdown";


export const SidebarAction = () => {
    //state to control sidebar dropdown
    const [isOpen, setIsOpen] = useState<boolean>(false);

    //handle changes of sidebar menu that does not require re-render
    const dropdownRef = useRef<HTMLDivElement>(null);

    //state to apply blur effect when sidebar menu is showing
    const { onToggle, removeBlur } = useBlurModal()

    //hook to detect changes in screen size, below md size sidebar will collapse
    const isMobile = useIsMobile();

    //toggle sidebardropdown
    const toggleDropdown = () => {
        setIsOpen(!isOpen)
        onToggle()
    }
    
    //using ref to detect clicks outside of it and trigger a change in state
    //use ref is use in this case as no re render is needed when tracking the mouse click
    const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setIsOpen(false)
            removeBlur()
        }
    };

    useEffect(() => {
        //runs when the component is mounted, since no dependancy array, it only run only after component mounted
        document.addEventListener("mousedown", handleClickOutside)

        //return statements in useEffect are cleanup function that only runs after the component unmount
        //no dependancy array means it only run once when component unmount
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        };
    });


    //sideeffect to collapse sidebar when screensize is wider than md size 
    useEffect(() => {
        if (!isMobile && isOpen) {
          setIsOpen(false);
          removeBlur();
        }
      }, [isMobile, isOpen, removeBlur]);

    return (
        <div className="p-3 block hover:bg-secondary cursor-pointer md:hidden" ref={dropdownRef} onClick={toggleDropdown}>
            <Menu strokeWidth={1.5} color="#9ca3af" className="size-[30px]"/>
            {isOpen && <SidebarDropdown />}
        </div>       
    )
}
