import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { queryKeyHash, readQuery, runQuery, subscribeQuery } from './cache';
import type { QueryOptions } from './types';

const DEFAULT_STALE_TIME_MS = 30_000;

export function useQuery<T>(options: QueryOptions<T>) {
  const hash = queryKeyHash(options.key);
  const enabled = options.enabled ?? true;
  const staleTimeMs = options.staleTimeMs ?? DEFAULT_STALE_TIME_MS;
  const queryRef = useRef(options.queryFn);

  useEffect(() => {
    queryRef.current = options.queryFn;
  });

  const subscribe = useCallback(
    (listener: () => void) => subscribeQuery(hash, listener),
    [hash],
  );

  const snapshot = useSyncExternalStore(
    subscribe,
    () => readQuery<T>(hash),
    () => readQuery<T>(hash),
  );

  useEffect(() => {
    if (!enabled) return;
    void runQuery(hash, () => queryRef.current(), staleTimeMs);
  }, [hash, enabled, staleTimeMs]);

  const refetch = useCallback(async () => {
    await runQuery(hash, () => queryRef.current(), staleTimeMs, true);
  }, [hash, staleTimeMs]);

  return {
    data: snapshot.data,
    errors: snapshot.errors,
    loading: snapshot.loading,
    updatedAt: snapshot.updatedAt,
    refetch,
  };
}
