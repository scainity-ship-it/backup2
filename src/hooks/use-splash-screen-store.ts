
import { create } from 'zustand';

type SplashScreenState = {
  isSplashVisible: boolean;
  hideSplash: () => void;
};

export const useSplashScreenStore = create<SplashScreenState>((set) => ({
  isSplashVisible: true,
  hideSplash: () => set({ isSplashVisible: false }),
}));