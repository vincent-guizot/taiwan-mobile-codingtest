import { useMemo } from 'react';
import { getCartSummary } from '../lib/cart';
import { useCartStore } from '../stores/cartStore';

export function useCart() {
  const items = useCartStore((state) => state.items);
  return useMemo(() => getCartSummary(items), [items]);
}
