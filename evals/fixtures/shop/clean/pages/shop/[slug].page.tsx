import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { Breadcrumbs } from '~/components/layout/breadcrumbs';
import { QuantityStepper } from '~/components/common/quantity-stepper';
import { Alert } from '~/components/ui/alert';
import { Button } from '~/components/ui/button';
import { EmptyState } from '~/components/ui/empty-state';
import { Price } from '~/components/ui/price';
import { Skeleton } from '~/components/ui/skeleton';
import { useProduct } from '~/browse/use-product';
import { cartStore } from '~/stores/cart-store';
import { toast } from '~/lib/toast';

export default function ProductPage() {
  const router = useRouter();
  const slug = typeof router.query.slug === 'string' ? router.query.slug : '';
  const { product, loading, errors } = useProduct(slug);
  const [quantity, setQuantity] = useState(1);

  if (loading) return <Skeleton lines={6} />;

  if (errors.length > 0) return <Alert tone="error">{errors[0]?.message}</Alert>;

  if (!product) {
    return (
      <EmptyState
        title="We couldn't find that product"
        description="It may have sold out or been renamed."
        action={<Link href="/shop">Back to the shop</Link>}
      />
    );
  }

  return (
    <main className="product-page">
      <Breadcrumbs items={[{ label: 'Shop', href: '/shop' }, { label: product.name }]} />
      <h1>{product.name}</h1>
      <Price cents={product.priceCents} />
      <p>{product.description}</p>
      <QuantityStepper value={quantity} onChange={setQuantity} />
      <div className="product-page__actions">
        <Button
          disabled={!product.inStock}
          onClick={() => {
            cartStore.addItem(product, quantity);
            toast.success(`${product.name} added to your cart.`);
          }}
        >
          Add to cart
        </Button>
        <Link href="/checkout/cart">View cart</Link>
      </div>
    </main>
  );
}
