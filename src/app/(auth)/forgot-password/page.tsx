import { ForgetPasswordForm } from "@/features/auth/components/ForgetPasswordForm";

import { ForgetPasswordHeader } from "@/app/(auth)/forgot-password/_components/ForgetPasswordHeader";

export default function ForgotPasswordPage () {        
    return (
        <div className="bg-white w-[400px] rounded-3xl px-8 py-10 space-y-4">
            <ForgetPasswordHeader />
            <ForgetPasswordForm />
        </div>
    )
}
