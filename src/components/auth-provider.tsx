
"use client";

import { useAuthStore } from '@/hooks/use-auth-store';
import { useLoadingStore } from '@/hooks/use-loading-store';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { LoadingSpinner } from './ui/loading-spinner';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { autoLogin, isLoggedIn, role, schoolId } = useAuthStore();
  const { stopLoading } = useLoadingStore();
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthCheckComplete, setIsAuthCheckComplete] = useState(false);

  useEffect(() => {
    const initializeAuth = async () => {
      const isPublicPage = ['/login', '/register-school', '/setup', '/'].includes(pathname);

      // If user is logged in, handle redirection logic.
      if (isLoggedIn) {
        const expectedPath = `/${role}`;
        // If logged in and on a public page, or on the wrong dashboard, redirect.
        if (isPublicPage || !pathname.startsWith(expectedPath)) {
            // Loading is already started by the link click, just redirect.
            router.replace(`${expectedPath}?schoolId=${schoolId}`);
            // Let the redirection complete. The effect will re-run on the new page.
            return;
        } else {
            // User is logged in and on the correct page.
            setIsAuthCheckComplete(true);
        }
        return; // End of logic for logged-in user
      }
      
      // User is not logged in.
      // If on a public page, no further action is needed.
      if (isPublicPage) {
        setIsAuthCheckComplete(true);
        return;
      }
      
      // User is not logged in and on a protected page. Try to auto-login.
      const autoLoginSuccess = await autoLogin();
      
      if (autoLoginSuccess) {
          // If auto-login succeeds, this useEffect will re-run and hit the `isLoggedIn` block.
          // The redirection will be handled there.
      } else {
        // Auto-login failed, redirect to login page.
        router.replace('/login');
      }
    };

    initializeAuth();
  // We only want to run this on path or isLoggedIn changes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, isLoggedIn]);
  
  // This effect ensures the loading spinner stops if the check completes.
  useEffect(() => {
    if (isAuthCheckComplete) {
      stopLoading();
    }
  }, [isAuthCheckComplete, stopLoading]);


  // For protected pages, show a loading spinner until the authentication check is complete.
  if (!isAuthCheckComplete && !['/login', '/register-school', '/setup', '/'].includes(pathname)) {
    return <LoadingSpinner />;
  }

  return <>{children}</>;
}