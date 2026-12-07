import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { getProduct } from '../data/products';
import { sanitizeCartItems } from '../lib/cart';
import type { CartItems } from '../types';

interface CartState {
  items: CartItems;
  addItem: (id: string, quantity?: number) => number;
  changeQuantity: (id: string, delta: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: {},
      addItem: (id, quantity = 1) => {
        const product = getProduct(id);
        if (!product || !Number.isSafeInteger(quantity) || quantity < 1) return 0;
        let added = 0;
        set((state) => {
          const previous = state.items[id] ?? 0;
          const next = Math.min(previous + quantity, product.stock);
          added = next - previous;
          return added > 0 ? { items: { ...state.items, [id]: next } } : state;
        });
        return added;
      },
      changeQuantity: (id, delta) => {
        const product = getProduct(id);
        if (!product || !Number.isSafeInteger(delta)) return;
        set((state) => {
          if (!state.items[id]) return state;
          const quantity = Math.max(1, Math.min(state.items[id] + delta, product.stock));
          return { items: { ...state.items, [id]: quantity } };
        });
      },
      setQuantity: (id, quantity) => {
        const product = getProduct(id);
        if (!product || !Number.isSafeInteger(quantity) || quantity < 1) return;
        set((state) =>
          state.items[id]
            ? { items: { ...state.items, [id]: Math.min(quantity, product.stock) } }
            : state,
        );
      },
      removeItem: (id) =>
        set((state) => {
          const items = { ...state.items };
          delete items[id];
          return { items };
        }),
      clearCart: () => set({ items: {} }),
    }),
    {
      name: 'orbit-cart-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      merge: (persisted, current) => ({
        ...current,
        items: sanitizeCartItems(
          persisted && typeof persisted === 'object' && 'items' in persisted ? persisted.items : {},
        ),
      }),
    },
  ),
);
