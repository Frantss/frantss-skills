import { useRouter } from 'next/router';
import { useState } from 'react';
import type { CardInput, PaymentMethod } from '~/lib/types';
import { checkoutStore, useCheckout } from '~/stores/checkout-store';
import { validateCard } from './card-validation';

export function usePaymentForm() {
  const router = useRouter();
  const { newCard, paymentMethod } = useCheckout();
  const [cardError, setCardError] = useState<string | null>(null);

  function selectMethod(method: PaymentMethod) {
    checkoutStore.set({ paymentMethod: method });
    setCardError(null);
  }

  function updateCard(card: CardInput) {
    checkoutStore.set({ newCard: card });
    if (cardError) setCardError(null);
  }

  function continueToReview() {
    if (paymentMethod.kind === 'new') {
      const message = validateCard(newCard);
      if (message) {
        setCardError(message);
        return;
      }
    }

    setCardError(null);
    router.push('/checkout/review');
  }

  return { card: newCard, cardError, selectMethod, updateCard, continueToReview };
}
