import { create } from 'zustand';
import type { BagItem, Product } from '../../types';
import { useUiStore } from '../../stores/uiStore';

interface BagState { items: BagItem[]; addToBag: (product: Product) => void; removeFromBag: (id: string) => void; }
export const useBagStore = create<BagState>((set) => ({ items: [], addToBag: (product) => { set((state) => { const existing = state.items.find((item) => item.id === product.id); return { items: existing ? state.items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...state.items, { ...product, quantity: 1 }] }; }); useUiStore.getState().openBag(); }, removeFromBag: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })) }));
