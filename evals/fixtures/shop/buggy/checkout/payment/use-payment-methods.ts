import { listPaymentMethods } from '~/lib/api/payment-methods';
import { isCardExpired } from '~/lib/dates';
import { queryKeys } from '~/lib/query/keys';
import { useQuery } from '~/lib/query/use-query';

const STALE_TIME_MS = 5 * 60_000;

export function usePaymentMethods() {
  const query = useQuery({
    key: queryKeys.paymentMethods,
    queryFn: listPaymentMethods,
    staleTimeMs: STALE_TIME_MS,
  });

  const options = (query.data ?? []).filter(
    (option) => !isCardExpired(option.expiryMonth, option.expiryYear),
  );

  return {
    options,
    loading: query.loading,
    errors: query.errors,
  };
}
