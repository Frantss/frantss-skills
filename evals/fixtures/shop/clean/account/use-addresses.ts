import { createAddress, deleteAddress, listAddresses } from '~/lib/api/account';
import { invalidateQueries } from '~/lib/query/cache';
import { queryKeys } from '~/lib/query/keys';
import { useMutation } from '~/lib/query/use-mutation';
import { useQuery } from '~/lib/query/use-query';
import { toast } from '~/lib/toast';
import type { Address, SavedAddress } from '~/lib/types';

export type SaveAddressInput = {
  id: string | null;
  address: Address;
};

export function useAddresses() {
  const query = useQuery({
    key: queryKeys.addresses,
    queryFn: listAddresses,
    staleTimeMs: 60_000,
  });

  const save = useMutation(
    (input: SaveAddressInput) => createAddress(input.address),
    {
      onSuccess: () => {
        invalidateQueries(queryKeys.addresses);
        toast.success('Address saved.');
      },
    },
  );

  const removal = useMutation(deleteAddress, {
    onSuccess: () => {
      invalidateQueries(queryKeys.addresses);
      toast.success('Address removed.');
    },
  });

  function remove(address: SavedAddress) {
    void removal.mutate(address.id);
  }

  return {
    addresses: query.data ?? [],
    loading: query.loading,
    errors: query.errors,
    save: save.mutate,
    saving: save.pending,
    remove,
    removing: removal.pending,
  };
}
