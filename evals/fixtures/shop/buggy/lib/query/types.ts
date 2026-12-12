import type { ApiError, ApiResult } from '~/lib/http/types';

export type QueryKey = readonly unknown[];

export type QuerySnapshot<T> = {
  data: T | undefined;
  errors: ApiError[];
  loading: boolean;
  updatedAt: number | null;
};

export type QueryOptions<T> = {
  key: QueryKey;
  queryFn: () => Promise<ApiResult<T>>;
  staleTimeMs?: number;
  enabled?: boolean;
};
