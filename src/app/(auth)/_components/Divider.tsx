import { Separator } from "@/components/ui/separator"

export const Divider = () => {
    return (
        <div className="my-8 inline-flex items-center">
            <Separator className="inline w-[145px] bg-border"/> 
            <span className="mx-4 text-xs font-medium text-foreground">Or</span>
            <Separator className="inline w-[145px] bg-border"/>
        </div>
    )
}
