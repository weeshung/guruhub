import { SettingsIcon } from "lucide-react";

import { Header } from "@/app/(root)/(protected)/settings/_components/Header";

type Props = {
    children: React.ReactNode
}

const SettingsLayout = async ({ children }: Props) => {
    return (         
        <div className="h-screen">
            <div className="flex items-center pb-1 space-x-2">
                <SettingsIcon strokeWidth={1} className="size-10"/>
                <h1 className="text-xl font-semibold">Settings</h1>
            </div>
            <Header />
                {children}
        </div>
        

     );
}
 
export default SettingsLayout;
