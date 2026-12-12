import { cancelSubscription, changePlan, getSubscription } from '~/lib/api/subscriptions';
import { setQueryData } from '~/lib/query/cache';
import { queryKeys } from '~/lib/query/keys';
import { useMutation } from '~/lib/query/use-mutation';
import { useQuery } from '~/lib/query/use-query';
import { toast } from '~/lib/toast';

export function useSubscription() {
  const query = useQuery({
    key: queryKeys.subscription,
    queryFn: getSubscription,
    staleTimeMs: 60_000,
  });

  const planChange = useMutation(changePlan, {
    onSuccess: (subscription) => {
      setQueryData(queryKeys.subscription, subscription);
      toast.success('Plan updated.');
    },
  });

  const cancellation = useMutation(cancelSubscription, {
    onSuccess: (subscription) => {
      setQueryData(queryKeys.subscription, subscription);
      toast.success('Subscription cancelled.');
    },
  });

  return {
    subscription: query.data,
    loading: query.loading,
    errors: query.errors,
    changePlan: planChange.mutate,
    savingPlan: planChange.pending,
    cancel: cancellation.mutate,
    cancelling: cancellation.pending,
  };
}
