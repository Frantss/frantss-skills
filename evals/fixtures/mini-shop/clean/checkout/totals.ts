import type { CartItem } from './store';

const TAX_RATE = 0.08;

export function computeTotals(items: CartItem[], discountCents: number) {
  const subtotalCents = items.reduce((sum, item) => sum + Math.round(item.priceCents * item.quantity), 0);
  const appliedDiscountCents = Math.min(discountCents, subtotalCents);
  const taxCents = Math.round((subtotalCents - appliedDiscountCents) * TAX_RATE);
  return {
    subtotalCents,
    discountCents: appliedDiscountCents,
    taxCents,
    totalCents: subtotalCents - appliedDiscountCents + taxCents,
  };
}

export type Totals = ReturnType<typeof computeTotals>;
