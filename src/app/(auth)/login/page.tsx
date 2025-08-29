import { OAuth } from "@/features/auth/components/OAuth";
import { LoginForm } from "@/features/auth/components/LoginForm";

import { Divider } from "@/app/(auth)/_components/Divider";
import { Footer } from "@/app/(auth)/_components/Footer";
import { LoginRegisterHeader } from "@/app/(auth)/_components/LoginRegisterHeader";

export default function LoginPage () {
    return (
        <div className="bg-background w-[400px] rounded-3xl px-8 py-10 space-y-6">
            <LoginRegisterHeader title="Login"/>
            <OAuth />
            <Divider />
            <LoginForm />
            <Footer 
                label="Don&apos;t have an account?"
                label2="Create account"
                href="/register"
            />
        </div>
    )
}
