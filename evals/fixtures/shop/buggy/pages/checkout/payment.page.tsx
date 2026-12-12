import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { PageHeader } from '~/components/common/page-header';
import { Alert } from '~/components/ui/alert';
import { Button } from '~/components/ui/button';
import { Skeleton } from '~/components/ui/skeleton';
import { NewCardFields } from '~/checkout/payment/new-card-fields';
import { PaymentMethodList } from '~/checkout/payment/payment-method-list';
import { usePaymentForm } from '~/checkout/payment/use-payment-form';
import { usePaymentMethods } from '~/checkout/payment/use-payment-methods';
import { useCheckoutTotals } from '~/checkout/totals/use-checkout-totals';
import { OrderSummary } from '~/checkout/totals/order-summary';
import { useCart } from '~/stores/cart-store';
import { useCheckout } from '~/stores/checkout-store';

export default function PaymentPage() {
  const router = useRouter();
  const { items } = useCart();
  const { shippingAddress, paymentMethod } = useCheckout();
  const { options, loading } = usePaymentMethods();
  const form = usePaymentForm();
  const totals = useCheckoutTotals();

  useEffect(() => {
    if (items.length === 0) {
      router.replace('/checkout/cart');
      return;
    }
    if (!shippingAddress) router.replace('/checkout/shipping');
  }, [items.length, shippingAddress, router]);

  return (
    <main className="checkout-step">
      <PageHeader title="Payment" description="Choose how you would like to pay." />
      {loading ? <Skeleton lines={2} /> : null}
      <PaymentMethodList
        options={options}
        value={paymentMethod}
        onChange={form.selectMethod}
      />
      {paymentMethod.kind === 'new' ? (
        <NewCardFields value={form.card} onChange={form.updateCard} />
      ) : null}
      {form.cardError ? <Alert tone="error">{form.cardError}</Alert> : null}
      <OrderSummary totals={totals} />
      <div className="checkout-actions">
        <Button variant="ghost" onClick={() => router.push('/checkout/shipping')}>
          Back to shipping
        </Button>
        <Button variant="ghost" onClick={() => router.push('/checkout/cart')}>
          Back to cart
        </Button>
        <Button onClick={form.continueToReview}>Continue to review</Button>
      </div>
    </main>
  );
}
