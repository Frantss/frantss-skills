import { listPaymentMethods } from '~/lib/api/payment-methods';
import { queryKeys } from '~/lib/query/keys';
import { useQuery } from '~/lib/query/use-query';

const STALE_TIME_MS = 5 * 60_000;

export function usePaymentMethods() {
  const query = useQuery({
    key: queryKeys.paymentMethods,
    queryFn: listPaymentMethods,
    staleTimeMs: STALE_TIME_MS,
  });

  return {
    options: query.data ?? [],
    loading: query.loading,
    errors: query.errors,
  };
}
