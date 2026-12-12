import { useEffect } from 'react';
import { cartStore } from '~/stores/cart-store';
import { checkoutStore } from '~/stores/checkout-store';

export function useOrderCleanup() {
  useEffect(() => {
    checkoutStore.subscribe(() => {
      if (checkoutStore.get().orderId) cartStore.clear();
    });
  }, []);
}
