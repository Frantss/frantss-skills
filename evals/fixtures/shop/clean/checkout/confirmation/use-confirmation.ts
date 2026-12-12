import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { computeTotals } from '~/checkout/totals/compute-totals';
import { useCart } from '~/stores/cart-store';
import { useCheckout } from '~/stores/checkout-store';

export function useConfirmation() {
  const router = useRouter();
  const { orderId, discountCents, shippingMethod } = useCheckout();
  const { items } = useCart();

  useEffect(() => {
    if (!orderId) router.replace('/checkout/cart');
  }, [orderId, router]);

  const totals = computeTotals({ items, discountCents, shippingMethod });

  return { orderId, totalCents: totals.totalCents };
}
