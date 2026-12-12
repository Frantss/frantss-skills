import { useEffect, useState } from 'react';
import { apiGet } from './api';

export type User = { id: string; name: string; email: string };

export function useSession() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    apiGet<User>('/me').then((result) => {
      if (cancelled) return;
      setUser(result.ok ? result.data : null);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { user, loading, setUser };
}
