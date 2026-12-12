import { useMemo } from 'react';
import { useCart } from '~/stores/cart-store';
import { useCheckout } from '~/stores/checkout-store';
import { selectCheckoutTotals } from '~/stores/selectors/checkout';
import type { Totals } from './compute-totals';

export function useCheckoutTotals(): Totals {
  const { items } = useCart();
  const { discountCents, shippingMethod } = useCheckout();

  return useMemo(
    () => selectCheckoutTotals({ items, discountCents, shippingMethod }),
    [items, discountCents, shippingMethod],
  );
}
