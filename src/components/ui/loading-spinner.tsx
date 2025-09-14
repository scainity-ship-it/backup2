"use client";

import Image from 'next/image';
import { useLoadingStore } from '@/hooks/use-loading-store';

export function LoadingSpinner() {
  const { isLoading } = useLoadingStore();

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="flex flex-col items-center text-center">
        <Image 
          src="https://i.ibb.co/60zGKzk8/Main-logo.png" 
          alt="Main-logo" 
          width="96" 
          height="96" 
          className="animate-pulse-logo h-24 w-24" 
          priority 
        />
      </div>
    </div>
  );
}