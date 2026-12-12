import { useRouter } from 'next/router';
import { useRef, useState } from 'react';
import { checkoutStore } from '~/stores/checkout-store';
import { runPayment } from './payment-flow';

export function usePay() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(false);

  async function pay() {
    if (checkoutStore.get().orderId) {
      void router.push('/checkout/confirmation');
      return;
    }
    if (inFlight.current) return;

    inFlight.current = true;
    setSubmitting(true);
    setError(null);

    const outcome = await runPayment((path) => {
      void router.push(path);
    });

    if (outcome.status === 'failed') {
      inFlight.current = false;
      setSubmitting(false);
      setError(outcome.message);
    }
  }

  return { pay, submitting, error };
}
