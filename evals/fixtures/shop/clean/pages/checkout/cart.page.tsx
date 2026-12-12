import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { PageHeader } from '~/components/common/page-header';
import { Button } from '~/components/ui/button';
import { CartLine } from '~/checkout/cart/cart-line';
import { CouponForm } from '~/checkout/cart/coupon-form';
import { EmptyCart } from '~/checkout/cart/empty-cart';
import { StartOverDialog } from '~/checkout/cart/start-over-dialog';
import { useCartActions } from '~/checkout/cart/use-cart-actions';
import { useOrderCleanup } from '~/checkout/cart/use-order-cleanup';
import { useCouponForm } from '~/checkout/coupon/use-coupon-form';
import { computeTotals } from '~/checkout/totals/compute-totals';
import { OrderSummary } from '~/checkout/totals/order-summary';
import { track } from '~/lib/analytics';
import { cartStore, useCart } from '~/stores/cart-store';
import { checkoutStore, useCheckout } from '~/stores/checkout-store';

export default function CartPage() {
  const router = useRouter();
  const [startOverOpen, setStartOverOpen] = useState(false);
  const { items } = useCart();
  const { discountCents, shippingMethod } = useCheckout();
  const coupon = useCouponForm();
  const actions = useCartActions();
  const totals = computeTotals({ items, discountCents, shippingMethod });

  useOrderCleanup();

  useEffect(() => {
    track('cart_viewed', { count: cartStore.get().items.length });
  }, []);

  function startOver() {
    checkoutStore.reset();
    setStartOverOpen(false);
    void router.push('/shop');
  }

  if (items.length === 0) return <EmptyCart />;

  return (
    <main className="checkout-step">
      <PageHeader title="Your cart" description="Review your items before checkout." />
      <ul className="cart-lines">
        {items.map((line) => (
          <CartLine
            key={line.id}
            line={line}
            onQuantityChange={actions.updateQuantity}
            onRemove={actions.removeLine}
          />
        ))}
      </ul>
      <CouponForm
        value={coupon.input}
        error={coupon.error}
        applying={coupon.applying}
        appliedCode={coupon.appliedCode}
        onChange={coupon.setInput}
        onApply={coupon.apply}
      />
      <OrderSummary totals={totals} />
      <div className="checkout-actions">
        <Button variant="ghost" onClick={() => setStartOverOpen(true)}>
          Start over
        </Button>
        <Button onClick={coupon.continueToShipping} disabled={coupon.applying}>
          Continue to shipping
        </Button>
      </div>
      <StartOverDialog
        open={startOverOpen}
        onCancel={() => setStartOverOpen(false)}
        onConfirm={startOver}
      />
    </main>
  );
}
