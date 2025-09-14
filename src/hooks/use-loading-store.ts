
import { create } from 'zustand';

type LoadingState = {
  isLoading: boolean;
  loadingCount: number;
  startLoading: () => void;
  stopLoading: () => void;
};

export const useLoadingStore = create<LoadingState>((set, get) => ({
  isLoading: false,
  loadingCount: 0,
  startLoading: () => set((state) => {
    const newCount = state.loadingCount + 1;
    return { isLoading: true, loadingCount: newCount };
  }),
  stopLoading: () => set((state) => {
    const newCount = Math.max(0, state.loadingCount - 1);
    return { 
      isLoading: newCount > 0, 
      loadingCount: newCount 
    };
  }),
}));