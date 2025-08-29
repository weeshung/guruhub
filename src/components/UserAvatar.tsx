import { cva, type VariantProps } from "class-variance-authority"

import { DEFAULT_USER_AVATAR_URL } from "@/constants"
import { 
    Avatar,
    AvatarFallback,
    AvatarImage 
} from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"


const avatarSizes = cva(
    "",
    {
        variants: {
            size: {
                default: "size-8", //current for nav bar dropdown menu profile icon
                lg: "h-[200px] w-[200px]" //current for settings profile 
            }
        },
        defaultVariants: {
            size:"default"
        }
    }
)

interface Props 
extends VariantProps<typeof avatarSizes> {
    imageUrl?: string | null,
    className?: string
}

export const UserAvatar = ({
    imageUrl,
    className,
    size
}: Props) => {
    
    //use default avatar image if user has no avatar image
    if(!imageUrl) {
        imageUrl = DEFAULT_USER_AVATAR_URL
    }

    return (
        <div className={className}>
            <div className="relative">
                <Avatar className={`
                    ${avatarSizes({ size })}
                `}>
                    <AvatarImage src={imageUrl} />
                    <AvatarFallback>
                        <Skeleton />
                    </AvatarFallback>
                </Avatar>
            </div>
        </div>
     );
}