import { useSyncExternalStore } from 'react';
import type { CartLine, Product } from '~/lib/types';

export type CartState = {
  items: CartLine[];
};

const initialState: CartState = {
  items: [],
};

let state = initialState;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function commit(next: CartState) {
  state = next;
  emit();
}

export const cartStore = {
  get: () => state,

  addItem(product: Pick<Product, 'id' | 'slug' | 'name' | 'priceCents'>, quantity = 1) {
    const existing = state.items.find((line) => line.productId === product.id);

    if (existing) {
      commit({
        ...state,
        items: state.items.map((line) =>
          line.id === existing.id ? { ...line, quantity: line.quantity + quantity } : line,
        ),
      });
      return;
    }

    const line: CartLine = {
      id: `line-${product.id}`,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      priceCents: product.priceCents,
      quantity,
    };

    state.items.push(line);
    state = { ...state };
    emit();
  },

  updateQuantity(lineId: string, quantity: number) {
    if (quantity <= 0) {
      commit({ ...state, items: state.items.filter((line) => line.id !== lineId) });
      return;
    }
    commit({
      ...state,
      items: state.items.map((line) => (line.id === lineId ? { ...line, quantity } : line)),
    });
  },

  removeItem(lineId: string) {
    commit({ ...state, items: state.items.filter((line) => line.id !== lineId) });
  },

  clear() {
    commit({ items: [] });
  },

  reset() {
    state = initialState;
    emit();
  },

  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

export function useCart() {
  return useSyncExternalStore(cartStore.subscribe, cartStore.get, cartStore.get);
}
