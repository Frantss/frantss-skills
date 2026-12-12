import type { ApiError, ApiResult } from '~/lib/http/types';
import type { QueryKey, QuerySnapshot } from './types';

type Entry = {
  data: unknown;
  errors: ApiError[];
  loading: boolean;
  updatedAt: number | null;
  promise: Promise<void> | null;
  queryFn: (() => Promise<ApiResult<unknown>>) | null;
  staleTimeMs: number;
  listeners: Set<() => void>;
  snapshot: QuerySnapshot<unknown>;
};

const entries = new Map<string, Entry>();

export function queryKeyHash(key: QueryKey) {
  return JSON.stringify(key);
}

function createEntry(): Entry {
  return {
    data: undefined,
    errors: [],
    loading: false,
    updatedAt: null,
    promise: null,
    queryFn: null,
    staleTimeMs: 30_000,
    listeners: new Set<() => void>(),
    snapshot: { data: undefined, errors: [], loading: false, updatedAt: null },
  };
}

function getEntry(hash: string) {
  let entry = entries.get(hash);
  if (!entry) {
    entry = createEntry();
    entries.set(hash, entry);
  }
  return entry;
}

function publish(entry: Entry) {
  entry.snapshot = {
    data: entry.data,
    errors: entry.errors,
    loading: entry.loading,
    updatedAt: entry.updatedAt,
  };
  for (const listener of entry.listeners) listener();
}

export function readQuery<T>(hash: string): QuerySnapshot<T> {
  return getEntry(hash).snapshot as QuerySnapshot<T>;
}

export function subscribeQuery(hash: string, listener: () => void) {
  const entry = getEntry(hash);
  entry.listeners.add(listener);
  return () => {
    entry.listeners.delete(listener);
  };
}

export async function runQuery(
  hash: string,
  queryFn: () => Promise<ApiResult<unknown>>,
  staleTimeMs: number,
  force = false,
): Promise<void> {
  const entry = getEntry(hash);
  entry.queryFn = queryFn;
  entry.staleTimeMs = staleTimeMs;

  if (entry.promise) return entry.promise;
  if (!force && entry.updatedAt !== null && Date.now() - entry.updatedAt < staleTimeMs) return;

  entry.loading = true;
  entry.errors = [];
  publish(entry);

  entry.promise = (async () => {
    const result = await queryFn();
    if (result.ok) {
      entry.data = result.data;
      entry.errors = [];
      entry.updatedAt = Date.now();
    } else {
      entry.errors = result.errors;
    }
    entry.loading = false;
    entry.promise = null;
    publish(entry);
  })();

  return entry.promise;
}

export function setQueryData<T>(key: QueryKey, data: T) {
  const entry = getEntry(queryKeyHash(key));
  entry.data = data;
  entry.errors = [];
  entry.updatedAt = Date.now();
  publish(entry);
}

export function invalidateQueries(key: QueryKey) {
  const prefix = JSON.stringify(key).slice(0, -1);
  for (const [hash, entry] of entries) {
    if (!hash.startsWith(prefix)) continue;
    entry.updatedAt = null;
    publish(entry);
    if (entry.queryFn) void runQuery(hash, entry.queryFn, entry.staleTimeMs, true);
  }
}

export function clearQueries() {
  for (const entry of entries.values()) {
    entry.data = undefined;
    entry.errors = [];
    entry.loading = false;
    entry.updatedAt = null;
    entry.promise = null;
    publish(entry);
  }
}
