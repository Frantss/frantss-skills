import { useSyncExternalStore } from 'react';

export type CartItem = { id: string; name: string; priceCents: number; quantity: number };
export type PaymentMethod = { kind: 'saved'; cardId: string } | { kind: 'new' };

type CheckoutState = {
  items: CartItem[];
  couponCode: string | null;
  discountCents: number;
  method: PaymentMethod;
  orderId: string | null;
};

const initialState: CheckoutState = {
  items: [],
  couponCode: null,
  discountCents: 0,
  method: { kind: 'new' },
  orderId: null,
};

let state = initialState;
const listeners = new Set<() => void>();

export const checkoutStore = {
  get: () => state,
  set(patch: Partial<CheckoutState>) {
    state = { ...state, ...patch };
    listeners.forEach((listener) => listener());
  },
  addItem(item: CartItem) {
    state = { ...state, items: [...state.items, item] };
    listeners.forEach((listener) => listener());
  },
  reset() {
    state = initialState;
    listeners.forEach((listener) => listener());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

export function useCheckout() {
  return useSyncExternalStore(checkoutStore.subscribe, checkoutStore.get);
}
