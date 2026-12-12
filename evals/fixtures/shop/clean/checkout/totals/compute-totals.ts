import type { CartLine, ShippingMethodId } from '~/lib/types';
import { isFreeShipping, shippingPriceCents } from './shipping-methods';

const TAX_RATE = 0.08;

export type TotalsInput = {
  items: CartLine[];
  discountCents: number;
  shippingMethod: ShippingMethodId;
};

export type Totals = {
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  taxCents: number;
  totalCents: number;
};

export function computeTotals({ items, discountCents, shippingMethod }: TotalsInput): Totals {
  const subtotalCents = items.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
  const appliedDiscountCents = Math.min(discountCents, subtotalCents);
  const discountedSubtotalCents = subtotalCents - appliedDiscountCents;
  const shippingCents = isFreeShipping(discountedSubtotalCents) ? 0 : shippingPriceCents(shippingMethod);
  const taxCents = Math.round(discountedSubtotalCents * TAX_RATE);

  return {
    subtotalCents,
    discountCents: appliedDiscountCents,
    shippingCents,
    taxCents,
    totalCents: discountedSubtotalCents + shippingCents + taxCents,
  };
}
