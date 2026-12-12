import { useEffect } from 'react';
import { PageHeader } from '~/components/common/page-header';
import { Button } from '~/components/ui/button';
import { CartLine } from '~/checkout/cart/cart-line';
import { CouponForm } from '~/checkout/cart/coupon-form';
import { EmptyCart } from '~/checkout/cart/empty-cart';
import { useCartActions } from '~/checkout/cart/use-cart-actions';
import { useCouponForm } from '~/checkout/coupon/use-coupon-form';
import { computeTotals } from '~/checkout/totals/compute-totals';
import { OrderSummary } from '~/checkout/totals/order-summary';
import { track } from '~/lib/analytics';
import { cartStore, useCart } from '~/stores/cart-store';
import { useCheckout } from '~/stores/checkout-store';

export default function CartPage() {
  const { items } = useCart();
  const { discountCents, shippingMethod } = useCheckout();
  const coupon = useCouponForm();
  const actions = useCartActions();
  const totals = computeTotals({ items, discountCents, shippingMethod });

  useEffect(() => {
    track('cart_viewed', { count: cartStore.get().items.length });
  }, []);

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
        <Button onClick={coupon.continueToShipping}>Continue to shipping</Button>
      </div>
    </main>
  );
}
