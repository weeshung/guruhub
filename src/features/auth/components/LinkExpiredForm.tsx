import Link from "next/link"

import { FormError } from "@/components/auth-user/FormError"

export const LinkExpiredForm = ({ error } : {
    error?: string
}) => {
    return (
    <div className="bg-background w-[400px] rounded-3xl px-8 py-10 space-y-4">
        <div className="text-center font-bold">GuruHub</div>
        <FormError message={error}/>
        <div className="text-sm">
            Please <Link href="/forgot-password" className="text-blue-600 hover:underline">Click here</Link> to resend your reset password link.
        </div>               
    </div>
  )
}
