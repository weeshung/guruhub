import { BlurProvider } from "@/providers/BlurProvider";

import { Navbar } from "@/components/navigation/navbar";
import { Sidebar } from "@/components/navigation/sidebar";


type Props = {
    children: React.ReactNode
}

const MainLayout = ({ children }: Props) => {
    return ( 
        <main>
            <Navbar />
            <div className="max-w-screen-xl mx-auto h-full pt-14 relative">
                <Sidebar />
                <div className="ml-3 pt-4 md:ml-[200px]">
                    <BlurProvider>
                        {children}
                    </BlurProvider>
                </div>
            </div>
        </main>
     );
}
 
export default MainLayout;
