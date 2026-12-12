import { useState } from 'react';
import { listOrders } from '~/lib/api/orders';
import { queryKeys } from '~/lib/query/keys';
import { useQuery } from '~/lib/query/use-query';

export function useOrders() {
  const [page, setPage] = useState(1);
  const query = useQuery({
    key: queryKeys.orders(page),
    queryFn: () => listOrders(page),
    staleTimeMs: 30_000,
  });

  const totalPages = query.data?.totalPages ?? 1;
  const hasNextPage = page < totalPages - 1;

  return {
    orders: query.data?.orders ?? [],
    page,
    totalPages,
    hasNextPage,
    loading: query.loading,
    errors: query.errors,
    nextPage: () => setPage((current) => Math.min(current + 1, totalPages)),
    previousPage: () => setPage((current) => Math.max(current - 1, 1)),
  };
}
