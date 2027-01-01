import { create } from 'zustand';

interface UiState {
  isBagOpen: boolean;
  isMenuOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  toggleMenu: () => void;
  closeMenu: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  isBagOpen: false,
  isMenuOpen: false,
  openBag: () => set({ isBagOpen: true }),
  closeBag: () => set({ isBagOpen: false }),
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  closeMenu: () => set({ isMenuOpen: false }),
}));
