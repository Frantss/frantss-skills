import { useRouter } from 'next/router';
import { useState } from 'react';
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

  async function pay({ method, card, totalCents }: PayInput) {
    setSubmitting(true);
    setError(null);
    const result = await apiPost<PayResponse>('/orders', {
      method,
      card: method.kind === 'new' ? card : undefined,
      totalCents,
    });
    setSubmitting(false);
    if (!result.ok) {
      setError(result.errors[0]?.message ?? 'Payment failed. Try again.');
      track('payment_failed');
    } else {
      checkoutStore.set({ orderId: result.data.orderId });
      track('payment_succeeded', { totalCents });
    }
    router.push('/checkout/confirmation');
  }

  return { pay, submitting, error };
}
