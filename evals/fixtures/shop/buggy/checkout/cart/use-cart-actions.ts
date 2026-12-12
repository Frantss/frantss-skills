import { cartStore } from '~/stores/cart-store';

export function useCartActions() {
  function updateQuantity(lineId: string, quantity: number) {
    cartStore.updateQuantity(lineId, quantity);
  }

  function removeLine(lineId: string) {
    cartStore.removeItem(lineId);
  }

  return { updateQuantity, removeLine };
}
