import type { CartLine, ShippingMethodId } from '~/lib/types';

export type TotalsKeyInput = {
  items: CartLine[];
  discountCents: number;
  shippingMethod: ShippingMethodId;
};

export function checkoutTotalsKey({ items }: TotalsKeyInput) {
  return items.map((line) => `${line.id}:${line.quantity}:${line.priceCents}`).join(',');
}
