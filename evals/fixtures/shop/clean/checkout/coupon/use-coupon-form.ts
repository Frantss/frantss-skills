import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import { track } from '~/lib/analytics';
import { selectSubtotalCents } from '~/stores/selectors/cart';
import { useCart } from '~/stores/cart-store';
import { checkoutStore, useCheckout } from '~/stores/checkout-store';
import { applyCoupon } from './apply-coupon';

export function useCouponForm() {
  const router = useRouter();
  const { items } = useCart();
  const { couponCode, discountCents } = useCheckout();
  const [input, setInput] = useState(couponCode ?? '');
  const [error, setError] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);
  const latestRequest = useRef(0);
  const subtotalCents = selectSubtotalCents(items);

  function updateInput(value: string) {
    latestRequest.current += 1;
    setInput(value);
    setApplying(false);
    if (error) setError(null);
  }

  useEffect(() => {
    return () => {
      latestRequest.current += 1;
    };
  }, []);

  async function apply() {
    const code = input.trim();
    if (code.length === 0) {
      setError('Enter a code.');
      return;
    }

    const requestId = latestRequest.current + 1;
    latestRequest.current = requestId;
    setApplying(true);
    setError(null);

    const result = await applyCoupon(code, subtotalCents);
    if (requestId !== latestRequest.current) return;

    setApplying(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }

    checkoutStore.set({ couponCode: result.code, discountCents: result.discountCents });
    track('coupon_applied', { code: result.code, discountCents: result.discountCents });
  }

  function continueToShipping() {
    if (items.length === 0) return;
    router.push('/checkout/shipping');
  }

  return {
    input,
    setInput: updateInput,
    error,
    applying,
    apply,
    continueToShipping,
    appliedCode: couponCode,
    discountCents,
    subtotalCents,
  };
}
