import { useRouter } from 'next/router';
import { useRef, useState } from 'react';
import { runPayment } from './payment-flow';

export function usePay() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(false);

  async function pay() {
    if (inFlight.current) return;

    inFlight.current = true;
    setSubmitting(true);
    setError(null);

    const outcome = await runPayment((path) => {
      void router.push(path);
    });

    if (outcome.status === 'paid') return;

    inFlight.current = false;
    setSubmitting(false);

    if (outcome.status === 'failed') setError(outcome.message);
  }

  return { pay, submitting, error };
}
