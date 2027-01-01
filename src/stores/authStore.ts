import { create } from 'zustand';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  login: (email) => set({ user: { email, name: email.split('@')[0] || 'Studio guest', role: 'standard' } }),
  logout: () => set({ user: null }),
}));
