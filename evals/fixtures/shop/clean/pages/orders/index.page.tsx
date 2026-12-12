import Link from 'next/link';
import { PageHeader } from '~/components/common/page-header';
import { Alert } from '~/components/ui/alert';
import { Button } from '~/components/ui/button';
import { EmptyState } from '~/components/ui/empty-state';
import { Skeleton } from '~/components/ui/skeleton';
import { Table } from '~/components/ui/table';
import { OrderRow } from '~/orders/order-row';
import { useOrders } from '~/orders/use-orders';

export default function OrdersPage() {
  const { orders, loading, errors, page, totalPages, hasNextPage, nextPage, previousPage } =
    useOrders();

  return (
    <main>
      <PageHeader title="Orders" description="Everything you have ordered from us." />
      {errors.length > 0 ? <Alert tone="error">{errors[0]?.message}</Alert> : null}
      {loading ? <Skeleton lines={4} /> : null}
      {!loading && orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          description="When you place an order it will show up here."
          action={<Link href="/shop">Start shopping</Link>}
        />
      ) : null}
      {orders.length > 0 ? (
        <>
          <Table caption="Order history">
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Placed</th>
                <th scope="col">Status</th>
                <th scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <OrderRow key={order.id} order={order} />
              ))}
            </tbody>
          </Table>
          <div className="pagination">
            <Button variant="ghost" disabled={page <= 1} onClick={previousPage}>
              Previous
            </Button>
            <span>
              Page {page} of {totalPages}
            </span>
            <Button variant="ghost" disabled={!hasNextPage} onClick={nextPage}>
              Next
            </Button>
          </div>
        </>
      ) : null}
    </main>
  );
}
