import { getProduct } from '~/lib/api/products';
import { queryKeys } from '~/lib/query/keys';
import { useQuery } from '~/lib/query/use-query';

export function useProduct(slug: string) {
  const query = useQuery({
    key: queryKeys.product(slug),
    queryFn: () => getProduct(slug),
    staleTimeMs: 60_000,
    enabled: slug.length > 0,
  });

  return {
    product: query.data,
    loading: query.loading,
    errors: query.errors,
  };
}
