import { createReturn } from '~/lib/api/returns';
import { queryKeys } from '~/lib/query/keys';
import { useMutation } from '~/lib/query/use-mutation';
import { invalidateQueries } from '~/lib/query/cache';
import { toast } from '~/lib/toast';

export function useStartReturn() {
  const mutation = useMutation(createReturn, {
    onSuccess: (request) => {
      invalidateQueries(queryKeys.returns(request.orderId));
      toast.success('Return requested.');
    },
  });

  return {
    startReturn: mutation.mutate,
    submitting: mutation.pending,
    errors: mutation.errors,
  };
}
