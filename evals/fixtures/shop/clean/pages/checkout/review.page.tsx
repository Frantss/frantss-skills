import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { PageHeader } from '~/components/common/page-header';
import { Alert } from '~/components/ui/alert';
import { Button } from '~/components/ui/button';
import { Price } from '~/components/ui/price';
import { usePay } from '~/checkout/payment/use-pay';
import { usePaymentMethods } from '~/checkout/payment/use-payment-methods';
import { ReviewDetails } from '~/checkout/review/review-details';
import { ReviewLines } from '~/checkout/review/review-lines';
import { ReviewSummary } from '~/checkout/review/review-summary';
import { useCheckoutTotals } from '~/checkout/totals/use-checkout-totals';
import { formatCardBrand, formatCardEnding } from '~/lib/format';
import { useCart } from '~/stores/cart-store';
import { useCheckout } from '~/stores/checkout-store';

export default function ReviewPage() {
  const router = useRouter();
  const { items } = useCart();
  const { shippingAddress, shippingMethod, paymentMethod } = useCheckout();
  const totals = useCheckoutTotals();
  const { pay, submitting, error } = usePay();
  const { options } = usePaymentMethods();
  const selectedCard =
    paymentMethod.kind === 'saved'
      ? options.find((option) => option.id === paymentMethod.cardId)
      : undefined;
  const savedCardLabel = selectedCard
    ? `${formatCardBrand(selectedCard.brand)} ${formatCardEnding(selectedCard.last4)}`
    : undefined;

  useEffect(() => {
    if (items.length === 0) {
      router.replace('/checkout/cart');
      return;
    }
    if (!shippingAddress) router.replace('/checkout/shipping');
  }, [items.length, shippingAddress, router]);

  if (!shippingAddress) return null;

  return (
    <main className="checkout-step">
      <PageHeader title="Review your order" description="Check the details before you pay." />
      <ReviewLines lines={items} />
      <ReviewDetails
        address={shippingAddress}
        shippingMethod={shippingMethod}
        paymentMethod={paymentMethod}
        savedCardLabel={savedCardLabel}
      />
      <ReviewSummary totals={totals} />
      {error ? <Alert tone="error">{error}</Alert> : null}
      <div className="checkout-actions">
        <Button variant="ghost" onClick={() => router.push('/checkout/payment')}>
          Back to payment
        </Button>
        <Button loading={submitting} onClick={() => void pay()}>
          Pay <Price cents={totals.totalCents} />
        </Button>
      </div>
    </main>
  );
}
