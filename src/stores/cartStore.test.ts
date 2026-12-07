import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCartSummary } from '../lib/cart';

const saved = new Map<string, string>();
vi.stubGlobal('localStorage', {
  getItem: (key: string) => saved.get(key) ?? null,
  setItem: (key: string, value: string) => saved.set(key, value),
  removeItem: (key: string) => saved.delete(key),
});
const { useCartStore } = await import('./cartStore');

beforeEach(() => {
  useCartStore.getState().clearCart();
  saved.clear();
});

describe('cart store quantity regression', () => {
  it('accumulates rapid additions using the latest state', () => {
    for (let index = 0; index < 10; index++) useCartStore.getState().addItem('phone-nova');
    expect(useCartStore.getState().items['phone-nova']).toBe(10);
    expect(getCartSummary(useCartStore.getState().items).quantity).toBe(10);
  });

  it('supports adding multiples and repeated quantity steps', () => {
    const store = useCartStore.getState();
    store.addItem('headphone-flow', 5);
    store.changeQuantity('headphone-flow', 3);
    store.changeQuantity('headphone-flow', 3);
    store.changeQuantity('headphone-flow', -1);
    expect(useCartStore.getState().items['headphone-flow']).toBe(10);
  });

  it('accepts a direct multi-digit quantity and recomputes totals', () => {
    const store = useCartStore.getState();
    store.addItem('headphone-flow');
    store.setQuantity('headphone-flow', 12);
    expect(getCartSummary(useCartStore.getState().items).total).toBe(849000 * 12);
  });

  it('enforces minimum one and maximum stock without deleting an item', () => {
    const store = useCartStore.getState();
    expect(store.addItem('tablet-air', 99)).toBe(6);
    expect(store.addItem('tablet-air')).toBe(0);
    store.changeQuantity('tablet-air', -99);
    expect(useCartStore.getState().items['tablet-air']).toBe(1);
    store.setQuantity('tablet-air', 999);
    expect(useCartStore.getState().items['tablet-air']).toBe(6);
  });

  it.each([0, -1, 1.5, NaN, Infinity])('ignores invalid quantity %s', (quantity) => {
    const store = useCartStore.getState();
    store.addItem('phone-nova', 2);
    store.setQuantity('phone-nova', quantity);
    store.addItem('phone-nova', quantity);
    expect(useCartStore.getState().items['phone-nova']).toBe(2);
  });

  it('does not insert unknown or absent products through quantity controls', () => {
    const store = useCartStore.getState();
    expect(store.addItem('unknown')).toBe(0);
    store.setQuantity('phone-nova', 2);
    store.changeQuantity('phone-nova', 1);
    expect(useCartStore.getState().items).toEqual({});
  });

  it('removes only the selected line, and clears all items on checkout', () => {
    const store = useCartStore.getState();
    store.addItem('phone-nova', 3);
    store.addItem('tablet-air', 2);
    store.removeItem('phone-nova');
    expect(useCartStore.getState().items).toEqual({ 'tablet-air': 2 });
    store.clearCart();
    expect(useCartStore.getState().items).toEqual({});
    expect(JSON.parse(saved.get('orbit-cart-v1')!).state.items).toEqual({});
  });

  it('restores saved quantities and removes invalid persisted entries', async () => {
    saved.set(
      'orbit-cart-v1',
      JSON.stringify({
        state: { items: { 'phone-nova': 3, 'tablet-air': 99, unknown: 2 } },
        version: 0,
      }),
    );
    await useCartStore.persist.rehydrate();
    expect(useCartStore.getState().items).toEqual({ 'phone-nova': 3, 'tablet-air': 6 });
  });
});
