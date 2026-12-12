import { useRouter } from 'next/router';
import { useState } from 'react';
import { PageHeader } from '~/components/common/page-header';
import { Alert } from '~/components/ui/alert';
import { EmptyState } from '~/components/ui/empty-state';
import { Input } from '~/components/ui/input';
import { Skeleton } from '~/components/ui/skeleton';
import { ProductFilters } from '~/browse/product-filters';
import { ProductGrid } from '~/browse/product-grid';
import type { BrowseSort } from '~/browse/filter-state';
import { parseBrowseState, toProductFilters } from '~/browse/filter-state';
import { useProductSearch } from '~/browse/use-product-search';
import { useProducts } from '~/browse/use-products';
import { useSearchSuggestions } from '~/browse/use-search-suggestions';

export default function ShopPage() {
  const router = useRouter();
  const initialState = parseBrowseState(router.query);
  const search = useProductSearch(initialState.query);
  const [category, setCategory] = useState(initialState.category);
  const [sort, setSort] = useState<BrowseSort>(initialState.sort);
  const suggestions = useSearchSuggestions(search.term);
  const { products, total, loading, errors } = useProducts(
    toProductFilters({ query: search.query, category, sort }),
  );

  return (
    <main>
      <PageHeader
        title="Shop"
        description={total > 0 ? `${total} items` : 'Everything for the campsite and the kitchen.'}
      />
      <div className="shop-toolbar">
        <Input
          list="product-suggestions"
          placeholder="Search products"
          value={search.term}
          onChange={(event) => search.setTerm(event.target.value)}
          aria-label="Search products"
        />
        <datalist id="product-suggestions">
          {suggestions.map((suggestion) => (
            <option key={suggestion} value={suggestion} />
          ))}
        </datalist>
        <ProductFilters
          category={category}
          sort={sort}
          onCategoryChange={setCategory}
          onSortChange={setSort}
        />
      </div>
      {errors.length > 0 ? <Alert tone="error">{errors[0]?.message}</Alert> : null}
      {loading ? <Skeleton lines={6} /> : null}
      {!loading && products.length === 0 ? (
        <EmptyState title="No products match" description="Try another search or category." />
      ) : null}
      <ProductGrid products={products} />
    </main>
  );
}
