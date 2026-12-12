import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { NewCardFields } from '../../checkout/new-card-fields';
import { OrderSummary } from '../../checkout/order-summary';
import { PaymentMethods } from '../../checkout/payment-methods';
import { checkoutStore, useCheckout, type PaymentMethod } from '../../checkout/store';
import { computeTotals } from '../../checkout/totals';
import { usePay } from '../../checkout/use-pay';
import { useSavedCards } from '../../checkout/use-saved-cards';
import { validateCard, type NewCard } from '../../checkout/validate-card';
import { Button } from '../../components/button';
import { FieldError } from '../../components/field-error';
import { formatCents } from '../../lib/money';

export default function PaymentPage() {
  const router = useRouter();
  const { items, discountCents, method } = useCheckout();
  const totals = computeTotals(items, discountCents);
  const { cards } = useSavedCards();
  const { pay, submitting, error } = usePay();
  const [card, setCard] = useState<NewCard>({ number: '', expiry: '', cvc: '' });
  const [cardError, setCardError] = useState<string | null>(null);

  useEffect(() => {
    if (items.length === 0) router.replace('/checkout/cart');
  }, [items.length, router]);

  function onMethodChange(next: PaymentMethod) {
    checkoutStore.set({ method: next });
    setCardError(null);
  }

  async function onPay() {
    if (method.kind === 'new') {
      const message = validateCard(card);
      if (message) {
        setCardError(message);
        return;
      }
    }
    setCardError(null);
    await pay({ method, card, totalCents: totals.totalCents });
  }

  return (
    <main>
      <h1>Payment</h1>
      <PaymentMethods cards={cards} value={method} onChange={onMethodChange} />
      {method.kind === 'new' ? <NewCardFields value={card} onChange={setCard} /> : null}
      <FieldError message={cardError} />
      <FieldError message={error} />
      <OrderSummary totals={totals} />
      <Button onClick={() => router.push('/checkout/cart')}>Back to cart</Button>
      <Button loading={submitting} onClick={onPay}>
        Pay {formatCents(totals.totalCents)}
      </Button>
    </main>
  );
}
