import { getOrder } from '~/lib/api/orders';
import { queryKeys } from '~/lib/query/keys';
import { useQuery } from '~/lib/query/use-query';

export function useOrder(id: string) {
  const query = useQuery({
    key: queryKeys.order(id),
    queryFn: () => getOrder(id),
    staleTimeMs: 30_000,
    enabled: id.length > 0,
  });

  return {
    order: query.data,
    loading: query.loading,
    errors: query.errors,
  };
}
