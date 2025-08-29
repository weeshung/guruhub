"use client"

import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  const [showSkeleton, setShowSkeleton] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkeleton(true);
    }, 1000); // 1-second delay

    return () => clearTimeout(timer); // Cleanup on unmount
  }, []);

  if (!showSkeleton) return null; // Delay rendering

  return (
    <div>
      <Skeleton className="w-[500px] h-[620px] mt-6 bg-muted flex-col p-10">
        <Skeleton className="rounded-full size-[200px] mx-auto mb-16 bg-foreground/10" />
        <Skeleton className="rounded-md h-[40px] w-[400px] mx-auto mb-8 bg-foreground/10" />
        <Skeleton className="rounded-md h-[160px] w-[400px] mx-auto bg-foreground/10" />
      </Skeleton>
    </div>
  );
}
