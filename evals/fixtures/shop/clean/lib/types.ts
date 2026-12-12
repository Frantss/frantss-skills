export type Address = {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
};

export type SavedAddress = Address & { id: string };

export type CardInput = {
  number: string;
  expiry: string;
  cvc: string;
};

export type CartLine = {
  id: string;
  productId: string;
  slug: string;
  name: string;
  priceCents: number;
  quantity: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceCents: number;
  category: string;
  tags: string[];
  inStock: boolean;
};

export type ProductFilters = {
  query?: string;
  category?: string;
  sort?: 'featured' | 'price-asc' | 'price-desc';
  page?: number;
};

export type PaymentMethod =
  | { kind: 'saved'; cardId: string }
  | { kind: 'new' };

export type SavedCard = {
  id: string;
  brand: string;
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
  status: 'active' | 'removed';
};

export type PaymentMethodOption = {
  id: string;
  brand: string;
  last4: string;
  expiryMonth: number;
  expiryYear: number;
};

export type ShippingMethodId = 'standard' | 'express';

export type OrderStatus = 'paid' | 'shipped' | 'delivered' | 'refunded';

export type OrderLine = {
  id: string;
  productId: string;
  name: string;
  priceCents: number;
  quantity: number;
};

export type OrderSummary = {
  id: string;
  number: string;
  placedAt: string;
  status: OrderStatus;
  totalCents: number;
};

export type OrderDetail = OrderSummary & {
  lines: OrderLine[];
  shippingAddress: Address;
  shippingMethod: ShippingMethodId;
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  taxCents: number;
};

export type ReturnReason = 'damaged' | 'wrong_item' | 'not_as_expected' | 'other';

export type ReturnRequest = {
  id: string;
  orderId: string;
  lineId: string;
  quantity: number;
  reason: ReturnReason;
  status: 'requested' | 'approved' | 'rejected';
  createdAt: string;
};

export type SubscriptionPlanId = 'monthly' | 'quarterly' | 'annual';

export type Subscription = {
  id: string;
  planId: SubscriptionPlanId;
  status: 'active' | 'paused' | 'cancelled';
  priceCents: number;
  startedAt: string;
  currentPeriodStart: string;
  currentPeriodEnd: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
};
