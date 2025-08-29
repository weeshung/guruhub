"use client"

import { useBlurModal } from "@/hooks/use-modal-store"

type Props = {
    children: React.ReactNode
}

export const BlurProvider = ({ children }: Props) => {
    const { isBlur } = useBlurModal()
    return (
        <div className={`${isBlur && "blur-[0.75px]"}`}>
            {children}
        </div>
    )
}
