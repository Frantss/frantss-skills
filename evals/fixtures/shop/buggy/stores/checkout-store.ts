import { useSyncExternalStore } from 'react';
import type { Address, CardInput, PaymentMethod, ShippingMethodId } from '~/lib/types';
import { cartStore } from './cart-store';

export type CheckoutState = {
  couponCode: string | null;
  discountCents: number;
  shippingAddress: Address | null;
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethod;
  newCard: CardInput;
  orderId: string | null;
  idempotencyKey: string | null;
};

const initialState: CheckoutState = {
  couponCode: null,
  discountCents: 0,
  shippingAddress: null,
  shippingMethod: 'standard',
  paymentMethod: { kind: 'new' },
  newCard: { number: '', expiry: '', cvc: '' },
  orderId: null,
  idempotencyKey: null,
};

let state = initialState;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

export const checkoutStore = {
  get: () => state,

  set(patch: Partial<CheckoutState>) {
    state = { ...state, ...patch };
    emit();
  },

  reset() {
    state = initialState;
    cartStore.reset();
    emit();
  },

  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

export function useCheckout() {
  return useSyncExternalStore(checkoutStore.subscribe, checkoutStore.get, checkoutStore.get);
}
