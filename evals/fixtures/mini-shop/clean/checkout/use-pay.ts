import { useRouter } from 'next/router';
import { useRef, useState } from 'react';
import { track } from '../lib/analytics';
import { apiPost } from '../lib/api';
import { checkoutStore, type PaymentMethod } from './store';
import type { NewCard } from './validate-card';

type PayResponse = { orderId: string; status: 'paid' | 'requires_action'; actionUrl?: string };
type PayInput = { method: PaymentMethod; card: NewCard; totalCents: number };

export function usePay() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const idempotencyKey = useRef(crypto.randomUUID());

  async function pay({ method, card, totalCents }: PayInput) {
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    const result = await apiPost<PayResponse>('/orders', {
      method,
      card: method.kind === 'new' ? card : undefined,
      totalCents,
      idempotencyKey: idempotencyKey.current,
    });
    setSubmitting(false);
    if (!result.ok) {
      setError(result.errors[0]?.message ?? 'Payment failed. Try again.');
      track('payment_failed');
      return;
    }
    if (result.data.status === 'requires_action') {
      if (result.data.actionUrl) window.location.assign(result.data.actionUrl);
      else setError('Your bank needs to verify this payment. Try again or use another card.');
      return;
    }
    checkoutStore.set({ orderId: result.data.orderId });
    track('payment_succeeded', { totalCents });
    router.push('/checkout/confirmation');
  }

  return { pay, submitting, error };
}
