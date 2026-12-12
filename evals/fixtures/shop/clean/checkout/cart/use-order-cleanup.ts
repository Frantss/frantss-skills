import { useEffect } from 'react';
import { cartStore } from '~/stores/cart-store';
import { checkoutStore } from '~/stores/checkout-store';

export function useOrderCleanup() {
  useEffect(() => {
    let previousOrderId = checkoutStore.get().orderId;
    const unsubscribe = checkoutStore.subscribe(() => {
      const orderId = checkoutStore.get().orderId;
      if (orderId && orderId !== previousOrderId) cartStore.clear();
      previousOrderId = orderId;
    });
    return unsubscribe;
  }, []);
}
