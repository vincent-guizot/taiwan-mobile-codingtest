import { getProduct } from '../data/products';
import type { CartItems, CartSummary } from '../types';

export const FREE_SHIPPING_THRESHOLD = 5000000;
export const SHIPPING_FEE = 25000;

// localStorage can contain old or edited data. Only restore valid catalog items.
export function sanitizeCartItems(value: unknown): CartItems {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};

  return Object.fromEntries(
    Object.entries(value).flatMap(([id, quantity]) => {
      const product = getProduct(id);
      return product && Number.isSafeInteger(quantity) && quantity > 0
        ? [[id, Math.min(quantity, product.stock)]]
        : [];
    }),
  );
}

export function getCartSummary(items: CartItems): CartSummary {
  const lines = Object.entries(sanitizeCartItems(items)).flatMap(([id, quantity]) => {
    const product = getProduct(id);
    return product ? [{ product, quantity, lineTotal: product.price * quantity }] : [];
  });
  const quantity = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

  return { lines, quantity, subtotal, shipping, total: subtotal + shipping };
}
