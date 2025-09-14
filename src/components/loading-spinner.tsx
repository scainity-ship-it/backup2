
"use client";

import Image from 'next/image';
import { useLoadingStore } from '@/hooks/use-loading-store';
import { cn } from '@/lib/utils';

export function LoadingSpinner() {
  const { isLoading } = useLoadingStore();

  return (
    <div className={cn(
        "fixed inset-0 z-[200] flex items-center justify-center bg-background/80 backdrop-blur-sm transition-opacity duration-300",
        isLoading ? "opacity-100 animate-in fade-in" : "opacity-0 pointer-events-none animate-out fade-out"
    )}>
      <div className="flex flex-col items-center text-center">
        <Image 
          src="https://i.ibb.co/60zGKzk8/Main-logo.png" 
          alt="Main-logo" 
          width="96" 
          height="96" 
          className={cn("h-24 w-24", isLoading && "animate-pulse-logo")}
          priority 
        />
      </div>
    </div>
  );
}