import type { ShippingMethodId } from '~/lib/types';

export const FREE_SHIPPING_THRESHOLD_CENTS = 7500;

export type ShippingMethod = {
  id: ShippingMethodId;
  label: string;
  description: string;
  priceCents: number;
};

export const SHIPPING_METHODS: ShippingMethod[] = [
  { id: 'standard', label: 'Standard', description: '4–6 business days', priceCents: 695 },
  { id: 'express', label: 'Express', description: '1–2 business days', priceCents: 1495 },
];

export function shippingPriceCents(id: ShippingMethodId) {
  return SHIPPING_METHODS.find((method) => method.id === id)?.priceCents ?? 0;
}

export function shippingMethodLabel(id: ShippingMethodId) {
  return SHIPPING_METHODS.find((method) => method.id === id)?.label ?? 'Standard';
}

export function isFreeShipping(subtotalCents: number) {
  return subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS;
}
