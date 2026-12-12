import Link from 'next/link';
import { PageHeader } from '~/components/common/page-header';
import { ProductGrid } from '~/browse/product-grid';
import { useProducts } from '~/browse/use-products';
import { Skeleton } from '~/components/ui/skeleton';

export default function HomePage() {
  const { products, loading } = useProducts({ sort: 'featured', page: 1 });

  return (
    <main>
      <PageHeader
        title="Gear for slow weekends"
        description="Canvas tents, cast iron and everything that makes a camp feel like home."
        actions={<Link href="/shop">Browse the shop</Link>}
      />
      {loading ? <Skeleton lines={4} /> : <ProductGrid products={products} />}
    </main>
  );
}
