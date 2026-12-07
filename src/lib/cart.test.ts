import { describe, expect, it } from 'vitest';
import { FREE_SHIPPING_THRESHOLD, getCartSummary, sanitizeCartItems, SHIPPING_FEE } from './cart';
import { products } from '../data/products';

describe('cart totals', () => {
  it('starts with zero quantities, shipping, and total', () => {
    expect(getCartSummary({})).toEqual({
      lines: [],
      quantity: 0,
      subtotal: 0,
      shipping: 0,
      total: 0,
    });
  });

  it('counts all units instead of distinct product lines', () => {
    const result = getCartSummary({ 'headphone-flow': 3, 'speaker-mini': 2 });
    expect(result.quantity).toBe(5);
    expect(result.lines).toHaveLength(2);
    expect(result.subtotal).toBe(849000 * 3 + 599000 * 2);
    expect(result.total).toBe(result.subtotal + SHIPPING_FEE);
  });

  it('calculates line totals after a multi-digit quantity update', () => {
    const result = getCartSummary({ 'headphone-flow': 10 });
    expect(result.lines[0].lineTotal).toBe(8490000);
    expect(result.quantity).toBe(10);
    expect(result.shipping).toBe(0);
  });

  it('charges shipping below the threshold and removes it above', () => {
    expect(getCartSummary({ 'speaker-mini': 1 }).shipping).toBe(SHIPPING_FEE);
    const full = getCartSummary({ 'phone-pro': 1 });
    expect(full.subtotal).toBeGreaterThanOrEqual(FREE_SHIPPING_THRESHOLD);
    expect(full.shipping).toBe(0);
    expect(full.total).toBe(full.subtotal);
  });
});

describe('persisted data validation', () => {
  it.each([null, undefined, 'invalid', 7, [], { missing: 3 }])(
    'ignores invalid saved state: %j',
    (value) => {
      expect(sanitizeCartItems(value)).toEqual({});
    },
  );

  it('rejects unknown products and invalid quantities while preserving valid lines', () => {
    expect(
      sanitizeCartItems({
        'phone-nova': 2,
        'phone-pro': -1,
        'tablet-air': 1.2,
        'headphone-flow': '3',
        'watch-active': 0,
        missing: 4,
      }),
    ).toEqual({ 'phone-nova': 2 });
  });

  it('clamps restored quantities to available stock', () => {
    expect(sanitizeCartItems({ 'phone-nova': 999 })).toEqual({ 'phone-nova': products[0].stock });
  });
});
