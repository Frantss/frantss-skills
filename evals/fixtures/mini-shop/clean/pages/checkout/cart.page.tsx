import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import { applyCoupon } from '../../checkout/coupon';
import { EmptyCart } from '../../checkout/empty-cart';
import { OrderSummary } from '../../checkout/order-summary';
import { checkoutStore, useCheckout } from '../../checkout/store';
import { computeTotals } from '../../checkout/totals';
import { Button } from '../../components/button';
import { FieldError } from '../../components/field-error';
import { track } from '../../lib/analytics';
import { formatCents } from '../../lib/money';

export default function CartPage() {
  const router = useRouter();
  const { items, couponCode, discountCents } = useCheckout();
  const [codeInput, setCodeInput] = useState(couponCode ?? '');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);
  const latestApply = useRef(0);
  const totals = computeTotals(items, discountCents);

  useEffect(() => {
    track('cart_viewed', { count: checkoutStore.get().items.length });
  }, []);

  async function onApply() {
    const requestId = ++latestApply.current;
    const code = codeInput.trim();
    setApplying(true);
    const result = await applyCoupon(code, totals.subtotalCents);
    if (requestId !== latestApply.current) return;
    setApplying(false);
    if (!result.ok) {
      setCouponError(result.message);
      return;
    }
    setCouponError(null);
    checkoutStore.set({ couponCode: code, discountCents: result.discountCents });
  }

  function onContinue() {
    router.push('/checkout/payment');
  }

  if (items.length === 0) return <EmptyCart />;

  return (
    <main>
      <h1>Your cart</h1>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} × {item.quantity}: {formatCents(item.priceCents * item.quantity)}
          </li>
        ))}
      </ul>
      <label>
        Discount code
        <input
          value={codeInput}
          onChange={(event) => setCodeInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') onApply();
          }}
        />
      </label>
      <Button loading={applying} onClick={onApply}>
        Apply
      </Button>
      <FieldError message={couponError} />
      <OrderSummary totals={totals} />
      <Button onClick={onContinue}>Continue to payment</Button>
    </main>
  );
}
