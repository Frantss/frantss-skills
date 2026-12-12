import { validateCoupon } from '~/lib/api/coupons';

export type CouponApplyResult =
  | { ok: true; code: string; discountCents: number }
  | { ok: false; message: string };

export async function applyCoupon(
  code: string,
  subtotalCents: number,
): Promise<CouponApplyResult> {
  if (code.length === 0) return { ok: false, message: 'Enter a code.' };

  const result = await validateCoupon(code, subtotalCents);
  if (!result.ok) {
    return { ok: false, message: result.errors[0]?.message ?? "This code can't be applied." };
  }

  return {
    ok: true,
    code: result.data.code,
    discountCents: result.data.discountCents,
  };
}
