import { useEffect } from 'react';
import { getProfile, updateProfile, type ProfileInput } from '~/lib/api/account';
import { setQueryData } from '~/lib/query/cache';
import { queryKeys } from '~/lib/query/keys';
import { useMutation } from '~/lib/query/use-mutation';
import { useQuery } from '~/lib/query/use-query';
import { toast } from '~/lib/toast';
import { sessionStore } from '~/stores/session-store';
import type { User } from '~/lib/types';

export function useProfile() {
  const query = useQuery({
    key: queryKeys.profile,
    queryFn: getProfile,
    staleTimeMs: 60_000,
  });

  const mutation = useMutation(updateProfile, {
    onSuccess: (user: User) => {
      setQueryData(queryKeys.profile, user);
      sessionStore.setUser(user);
      toast.success('Profile saved.');
    },
  });

  useEffect(() => {
    if (query.data) sessionStore.setUser(query.data);
  }, [query.data]);

  return {
    profile: query.data,
    loading: query.loading,
    errors: query.errors,
    save: mutation.mutate,
    saving: mutation.pending,
    saveErrors: mutation.errors,
  };
}

export type { ProfileInput };
