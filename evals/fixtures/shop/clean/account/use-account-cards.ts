import { listSavedCards, removeSavedCard } from '~/lib/api/account';
import { invalidateQueries } from '~/lib/query/cache';
import { queryKeys } from '~/lib/query/keys';
import { useMutation } from '~/lib/query/use-mutation';
import { useQuery } from '~/lib/query/use-query';
import { toast } from '~/lib/toast';

const STALE_TIME_MS = 5 * 60_000;

export function useAccountCards() {
  const query = useQuery({
    key: queryKeys.savedCards,
    queryFn: listSavedCards,
    staleTimeMs: STALE_TIME_MS,
  });

  const removal = useMutation(removeSavedCard, {
    onSuccess: () => {
      invalidateQueries(queryKeys.savedCards);
      invalidateQueries(queryKeys.paymentMethods);
      toast.success('Card removed.');
    },
  });

  return {
    cards: query.data ?? [],
    loading: query.loading,
    errors: query.errors,
    remove: removal.mutate,
    removing: removal.pending,
  };
}
