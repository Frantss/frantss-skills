import { http } from '~/lib/http/client';
import type { ApiResult } from '~/lib/http/types';
import { dollarsToCents } from '~/lib/money';

type CouponPayload = {
  code: string;
  discount: number;
  description?: string;
};

export type CouponValidation = {
  code: string;
  discountCents: number;
  description?: string;
};

export async function validateCoupon(
  code: string,
  subtotalCents: number,
): Promise<ApiResult<CouponValidation>> {
  const result = await http.post<CouponPayload>('/coupons/validate', { code, subtotalCents });
  if (!result.ok) return result;

  return {
    ok: true,
    data: {
      code: result.data.code,
      discountCents: dollarsToCents(result.data.discount),
      description: result.data.description,
    },
  };
}
