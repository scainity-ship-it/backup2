
"use client";

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { useEffect, useState } from 'react';

type Theme = "light" | "dark";
const THEME_STORAGE_KEY = 'theme-storage';

type ThemeState = {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
};

// This function applies the theme to the document
const applyTheme = (theme: Theme) => {
  if (typeof window !== 'undefined') {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    document.documentElement.style.colorScheme = theme;
  }
};

// Create the Zustand store for theme management
export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "dark", 
      toggleTheme: () => set((state) => {
        const newTheme = state.theme === "light" ? "dark" : "light";
        return { theme: newTheme };
      }),
      setTheme: (theme) => set(() => {
        return { theme };
      }),
    }),
    {
      name: THEME_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// This custom hook applies the theme on the client side and listens for changes.
export const useTheme = () => {
    const { theme, toggleTheme, setTheme } = useThemeStore();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (isMounted) {
            applyTheme(theme);
        }
    }, [theme, isMounted]);

    // Return a stable theme value during SSR and initial client render
    // to prevent hydration mismatch.
    const currentTheme = isMounted ? theme : "dark";

    return { theme: currentTheme, toggleTheme, setTheme };
}