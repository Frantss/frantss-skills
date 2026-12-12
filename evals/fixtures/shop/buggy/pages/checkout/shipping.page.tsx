import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { AddressFields } from '~/components/common/address-fields';
import { PageHeader } from '~/components/common/page-header';
import { Button } from '~/components/ui/button';
import { ShippingOptions } from '~/checkout/shipping/shipping-options';
import { useShippingForm } from '~/checkout/shipping/use-shipping-form';
import { useCart } from '~/stores/cart-store';

export default function ShippingPage() {
  const router = useRouter();
  const { items } = useCart();
  const form = useShippingForm();

  useEffect(() => {
    if (items.length === 0) router.replace('/checkout/cart');
  }, [items.length, router]);

  return (
    <main className="checkout-step">
      <PageHeader title="Shipping" description="Where should we send your order?" />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          form.submit();
        }}
      >
        <AddressFields value={form.values} errors={form.errors} onChange={form.update} />
        <ShippingOptions value={form.shippingMethod} onChange={form.selectMethod} />
        <div className="checkout-actions">
          <Button variant="ghost" onClick={() => router.push('/checkout/cart')}>
            Back to cart
          </Button>
          <Button type="submit">Continue to payment</Button>
        </div>
      </form>
    </main>
  );
}
