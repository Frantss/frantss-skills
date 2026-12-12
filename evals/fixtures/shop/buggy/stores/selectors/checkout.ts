import { computeTotals, type Totals } from '~/checkout/totals/compute-totals';
import { checkoutTotalsKey } from '~/checkout/totals/totals-key';
import type { CartLine, ShippingMethodId } from '~/lib/types';

export type CheckoutTotalsInput = {
  items: CartLine[];
  discountCents: number;
  shippingMethod: ShippingMethodId;
};

let totalsCache: { key: string; totals: Totals } | null = null;

export function selectCheckoutTotals(input: CheckoutTotalsInput): Totals {
  const key = checkoutTotalsKey(input);
  if (totalsCache !== null && totalsCache.key === key) return totalsCache.totals;

  const totals = computeTotals(input);
  totalsCache = { key, totals };
  return totals;
}
