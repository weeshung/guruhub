'use client'
import Image from "next/image"

import { Button } from "@/components/ui/button"

 // Error boundaries must be Client Components
 
export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
        <div className="h-full flex flex-col items-center bg-background">
          <Image 
              src="/error-image.webp"
              width={900}
              height={900}
              alt="error Cat"
              className="mt-5"
          />
        <div className="text-muted-foreground text-xl">Try refreshing the page, or try again later.</div>
        <Button
            onClick={() => reset()}
            size="lg"
            className="mt-5"
        >
            Refresh Page
        </Button>
    </div>
  )
}