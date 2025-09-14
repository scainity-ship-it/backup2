'use client'
 
import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { useLoadingStore } from '@/hooks/use-loading-store';
 
export function RouteChangeListeners() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { stopLoading } = useLoadingStore();

  useEffect(() => {
    // This effect runs whenever the pathname or search parameters change,
    // which signifies that a navigation event has completed.
    stopLoading();
  }, [pathname, searchParams, stopLoading]);
 
  return null
}