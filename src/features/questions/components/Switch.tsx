"use client"

import { Earth, Lock } from "lucide-react";

type Props = {
    isOn: boolean;
    onToggle: () => void;
  }

export const Switch = ({
    isOn,
    onToggle
}: Props) => {
    // const Icon: LucideIcon = "Earth"
    return (
        <button
        onClick={onToggle}
        className="relative flex items-center h-8 w-20 rounded-full transition-colors bg-foreground"
        aria-label="Toggle switch"
        >
            <span
            className={`absolute w-6 h-6 bg-background rounded-full transition-transform ${
                isOn ? "translate-x-[52px]" : "translate-x-1"
            }`}
            />
            {isOn ? (
                <>
                    <div className="text-background font-semibold text-xs ml-2">Private</div>
                    <Lock
                        className="absolute left-[56px] text-forground" 
                        size={16}
                    />
                </>
            ):(
                <>
                    <div className="text-background font-semibold ml-8 text-xs">Public</div>
                    <Earth
                        className="absolute left-[7px] text-forground"
                        size={16}
                    />
                </>
            )}

        </button>    
    )
}
