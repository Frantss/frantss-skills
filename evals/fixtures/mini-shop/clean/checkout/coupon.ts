import { apiPost } from '../lib/api';
import { toCents } from '../lib/money';

type CouponResult = { ok: true; discountCents: number } | { ok: false; message: string };

export async function applyCoupon(code: string, subtotalCents: number): Promise<CouponResult> {
  if (!code) return { ok: false, message: 'Enter a code.' };
  const result = await apiPost<{ discount: number }>('/coupons/apply', { code, subtotalCents });
  if (!result.ok) return { ok: false, message: result.errors[0]?.message ?? "This code can't be applied." };
  return { ok: true, discountCents: toCents(result.data.discount) };
}
