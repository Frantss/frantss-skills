import { listProducts } from '~/lib/api/products';
import { queryKeys } from '~/lib/query/keys';
import { useQuery } from '~/lib/query/use-query';
import type { ProductFilters } from '~/lib/types';

const STALE_TIME_MS = 60_000;

export function useProducts(filters: ProductFilters) {
  const query = useQuery({
    key: queryKeys.products(filters),
    queryFn: () => listProducts(filters),
    staleTimeMs: STALE_TIME_MS,
  });

  return {
    products: query.data?.products ?? [],
    total: query.data?.total ?? 0,
    loading: query.loading,
    errors: query.errors,
  };
}
