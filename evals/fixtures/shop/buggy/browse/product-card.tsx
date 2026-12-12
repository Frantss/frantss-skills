import Link from 'next/link';
import { Button } from '~/components/ui/button';
import { Price } from '~/components/ui/price';
import { cartStore } from '~/stores/cart-store';
import { toast } from '~/lib/toast';
import { truncate } from '~/lib/format';
import type { Product } from '~/lib/types';

export function ProductCard({ product }: { product: Product }) {
  function addToCart() {
    cartStore.addItem(product);
    toast.success(`${product.name} added to your cart.`);
  }

  return (
    <article className="product-card">
      <Link href={`/shop/${product.slug}`} className="product-card__name">
        {product.name}
      </Link>
      <p className="product-card__description">{truncate(product.description, 96)}</p>
      <Price cents={product.priceCents} />
      <Button onClick={addToCart} disabled={!product.inStock} variant="secondary">
        {product.inStock ? 'Add to cart' : 'Sold out'}
      </Button>
    </article>
  );
}
