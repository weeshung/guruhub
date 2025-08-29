import { FaExclamationTriangle } from "react-icons/fa"

type Props = {
    message?: string
    className?: string
}

export const FormError = ({ message, className }:Props) => {
    if (!message) {
        return null
    } 


    return (
        <div 
            className={`bg-destructive/5 p-3 rounded-md flex items-center gap-x-2 text-sm text-destructive transition
            ${className}`}
        >
            <FaExclamationTriangle className="h-4 w-4 shrink-0"/>
            <p>{message}</p>
        </div>
    )
}