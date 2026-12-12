import { http } from '~/lib/http/client';
import type { ApiResult } from '~/lib/http/types';
import type {
  Address,
  CardInput,
  OrderDetail,
  OrderLine,
  OrderSummary,
  PaymentMethod,
  ShippingMethodId,
} from '~/lib/types';

export type OrderTotals = {
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  taxCents: number;
  totalCents: number;
};

export type CreateOrderInput = {
  lines: OrderLine[];
  shippingAddress: Address;
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethod;
  card?: CardInput;
  couponCode: string | null;
  totals: OrderTotals;
};

export type CreateOrderResponse = {
  orderId: string;
  status: 'paid' | 'requires_action';
  actionUrl?: string;
};

export type OrderListResponse = {
  orders: OrderSummary[];
  page: number;
  totalPages: number;
};

export function createOrder(
  input: CreateOrderInput,
  idempotencyKey: string,
): Promise<ApiResult<CreateOrderResponse>> {
  return http.post<CreateOrderResponse>('/orders', input, {
    idempotency: true,
    timeoutMs: 20_000,
    headers: { 'Idempotency-Key': idempotencyKey },
  });
}

export function listOrders(page: number): Promise<ApiResult<OrderListResponse>> {
  return http.get<OrderListResponse>(`/orders?page=${page}`);
}

export function getOrder(id: string): Promise<ApiResult<OrderDetail>> {
  return http.get<OrderDetail>(`/orders/${encodeURIComponent(id)}`);
}
