
"use client";

import Image from 'next/image';
import { useSplashScreenStore } from '@/hooks/use-splash-screen-store';
import { cn } from '@/lib/utils';

export default function SplashScreen() {
  const { isSplashVisible } = useSplashScreenStore();

  return (
    <div
      className={cn(
        "fixed inset-0 z-[200] flex items-center justify-center bg-background transition-opacity duration-500",
        isSplashVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <div className="flex flex-col items-center text-center">
        <Image 
          src="https://i.ibb.co/60zGKzk8/Main-logo.png" 
          alt="Main-logo" 
          width="192" 
          height="192" 
          className="animate-pulse-logo h-32 w-32 sm:h-48 sm:w-48" 
          priority 
        />
      </div>
    </div>
  );
}