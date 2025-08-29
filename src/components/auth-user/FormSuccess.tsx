import { CheckCircle } from "lucide-react"

type Props = {
    message?: string
}

export const FormSuccess = ({ message }:Props) => {
    if (!message) {
        return null
    }

    return (
        <div className="bg-emerald-500/15 p-3 rounded-md flex
        items-center gap-x-2">
            <CheckCircle color="#10b981" className="min-h-7 min-w-7"/>
            <p className="text-[13px]">{message}</p>
        </div>
    )
}