import { http } from '~/lib/http/client';
import type { ApiResult } from '~/lib/http/types';
import type { PaymentMethodOption } from '~/lib/types';

export function listPaymentMethods(): Promise<ApiResult<PaymentMethodOption[]>> {
  return http.get<PaymentMethodOption[]>('/checkout/payment-methods');
}

export function removePaymentMethod(id: string): Promise<ApiResult<{ removed: boolean }>> {
  return http.delete<{ removed: boolean }>(`/checkout/payment-methods/${id}`);
}
