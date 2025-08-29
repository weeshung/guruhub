import Link from "next/link";

import { auth } from "@/auth";
import { Button } from "@/components/ui/button";

import { Avatar } from "@/components/navigation/navbar/Avatar";


export const Action = async () => {            
    const session = await auth()
    
    return (
        <div className="flex items-center space-x-2">
            {!session ? (
                <>
                <Link href="/login">
                    <Button size="sm" variant="link2" className="font-semibold hover:text-neon-carrot-500">
                        Login
                    </Button>
                </Link>
                <Link href="/register">
                    <Button size="sm" className="font-semibold bg-neon-carrot-400 hover:bg-neon-carrot-500">
                        Sign up
                    </Button>
                </Link>
                </>
            ): (
                <Avatar imageUrl={session?.user?.image}/>      
            )}
        </div>
    )
    }
