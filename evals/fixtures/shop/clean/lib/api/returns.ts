import { http } from '~/lib/http/client';
import type { ApiResult } from '~/lib/http/types';
import type { ReturnReason, ReturnRequest } from '~/lib/types';

export type CreateReturnInput = {
  orderId: string;
  lineId: string;
  quantity: number;
  reason: ReturnReason;
  note?: string;
};

export function createReturn(input: CreateReturnInput): Promise<ApiResult<ReturnRequest>> {
  return http.post<ReturnRequest>(
    `/orders/${input.orderId}/returns`,
    {
      lineId: input.lineId,
      quantity: input.quantity,
      reason: input.reason,
      note: input.note,
    },
    { retries: 0 },
  );
}

export function listReturns(orderId: string): Promise<ApiResult<ReturnRequest[]>> {
  return http.get<ReturnRequest[]>(`/orders/${orderId}/returns`);
}
