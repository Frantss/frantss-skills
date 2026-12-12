import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { AppShell } from '~/components/layout/app-shell';
import { ToastViewport } from '~/components/layout/toast-viewport';
import { getProfile } from '~/lib/api/account';
import { queryKeys } from '~/lib/query/keys';
import { useQuery } from '~/lib/query/use-query';
import { sessionStore } from '~/stores/session-store';

export default function App({ Component, pageProps }: AppProps) {
  const profile = useQuery({
    key: queryKeys.profile,
    queryFn: getProfile,
    staleTimeMs: 5 * 60_000,
  });

  useEffect(() => {
    if (profile.data) sessionStore.setUser(profile.data);
  }, [profile.data]);

  return (
    <AppShell>
      <Component {...pageProps} />
      <ToastViewport />
    </AppShell>
  );
}
