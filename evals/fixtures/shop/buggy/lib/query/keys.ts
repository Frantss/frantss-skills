import type { ProductFilters } from '~/lib/types';

export const queryKeys = {
  session: ['session'] as const,
  products: (filters: ProductFilters) => ['products', filters] as const,
  product: (slug: string) => ['product', slug] as const,
  paymentMethods: ['checkout', 'payment-methods'] as const,
  savedCards: ['checkout', 'payment-methods'] as const,
  addresses: ['account', 'addresses'] as const,
  profile: ['account', 'profile'] as const,
  orders: (page: number) => ['orders', page] as const,
  order: (id: string) => ['order', id] as const,
  returns: (orderId: string) => ['returns', orderId] as const,
  subscription: ['subscription'] as const,
};
