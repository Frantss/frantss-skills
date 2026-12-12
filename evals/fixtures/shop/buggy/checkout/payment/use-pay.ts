import { useRouter } from 'next/router';
import { useState } from 'react';
import { runPayment } from './payment-flow';

export function usePay() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function pay() {
    setSubmitting(true);
    setError(null);

    const outcome = await runPayment((path) => {
      void router.push(path);
    });

    if (outcome.status === 'paid') return;

    setSubmitting(false);

    if (outcome.status === 'failed') setError(outcome.message);
  }

  return { pay, submitting, error };
}
