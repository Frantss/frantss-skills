import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { checkoutStore, useCheckout } from '../../checkout/store';
import { computeTotals } from '../../checkout/totals';

export default function ConfirmationPage() {
  const router = useRouter();
  const { orderId, items, discountCents } = useCheckout();
  const totals = computeTotals(items, discountCents);

  useEffect(() => {
    if (!orderId) router.replace('/checkout/cart');
  }, [orderId, router]);

  if (!orderId) return null;

  return (
    <main>
      <h1>Order placed</h1>
      <p>Order #{orderId}</p>
      <p>You paid ${totals.totalCents / 100}.</p>
      <Link href="/" onClick={() => checkoutStore.reset()}>
        Back to shop
      </Link>
    </main>
  );
}
