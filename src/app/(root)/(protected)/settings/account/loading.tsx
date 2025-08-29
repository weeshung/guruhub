"use client"

import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    const [showSkeleton, setShowSkeleton] = useState(false);

    useEffect(() => {
    const timer = setTimeout(() => {
        setShowSkeleton(true);
    }, 10000); // 1-second delay

    return () => clearTimeout(timer); // Cleanup on unmount
    }, []);

    if (!showSkeleton) return null; // Delay rendering

    return (
        <Skeleton className="w-[500px] h-[320px] mt-6 bg-muted"/>
    );
}
