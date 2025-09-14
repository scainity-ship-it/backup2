
"use client";

import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { LoadingSpinner } from '@/components/loading-spinner';
import { Suspense } from 'react';
import { AuthProvider } from '@/components/auth-provider';
import { RouteChangeListeners } from '@/components/route-change-listeners';
import { useTheme } from '@/hooks/use-theme-store';
import dynamic from 'next/dynamic';

// This script runs before the React app hydrates.
// It checks localStorage for a saved theme and applies it to the <html> tag.
// This prevents the "flash of incorrect theme" (FOUC).
const themeScript = `
  (function() {
    try {
      var theme = localStorage.getItem('theme-storage');
      if (theme) {
        var themeState = JSON.parse(theme);
        var themeValue = themeState.state.theme || 'dark';
        document.documentElement.classList.add(themeValue);
        document.documentElement.style.colorScheme = themeValue;
      } else {
        // Default to dark if nothing is in storage
        document.documentElement.classList.add('dark');
        document.documentElement.style.colorScheme = 'dark';
      }
    } catch (e) {
      // Fallback in case of errors
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    }
  })();
`;

const AiChatbot = dynamic(() => import('@/components/ai-chatbot'), { ssr: false });


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Initialize the theme store. This sets up listeners and handles theme changes
  // after the initial load.
  useTheme();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>SCAIAPP</title>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
        <link rel="icon" href="https://i.ibb.co/60zGKzk8/Main-logo.png" type="image/png" />
      </head>
      <body className="font-body antialiased">
          <Suspense>
            <AuthProvider>
              {children}
            </AuthProvider>
            <RouteChangeListeners />
          </Suspense>
        <LoadingSpinner />
        <AiChatbot />
        <Toaster />
      </body>
    </html>
  );
}