import Link from 'next/link';
import { useRouter } from 'next/router';
import { AddressSummary } from '~/components/common/address-summary';
import { PageHeader } from '~/components/common/page-header';
import { Alert } from '~/components/ui/alert';
import { Button } from '~/components/ui/button';
import { Price } from '~/components/ui/price';
import { Skeleton } from '~/components/ui/skeleton';
import { formatDate } from '~/lib/dates';
import { OrderLineList } from '~/orders/order-line-list';
import { StatusBadge } from '~/orders/status-badge';
import { useOrder } from '~/orders/use-order';

export default function OrderDetailPage() {
  const router = useRouter();
  const id = typeof router.query.id === 'string' ? router.query.id : '';
  const { order, loading, errors } = useOrder(id);

  if (loading) return <Skeleton lines={6} />;

  if (!order) {
    return <Alert tone="error">{errors[0]?.message ?? 'We could not find that order.'}</Alert>;
  }

  return (
    <main>
      <PageHeader
        title={`Order #${order.number}`}
        description={`Placed ${formatDate(order.placedAt)}`}
        actions={<StatusBadge status={order.status} />}
      />
      <OrderLineList lines={order.lines} />
      <dl className="order-totals">
        <div>
          <dt>Subtotal</dt>
          <dd>
            <Price cents={order.subtotalCents} />
          </dd>
        </div>
        {order.discountCents > 0 ? (
          <div>
            <dt>Discount</dt>
            <dd>
              -<Price cents={order.discountCents} />
            </dd>
          </div>
        ) : null}
        <div>
          <dt>Shipping</dt>
          <dd>
            <Price cents={order.shippingCents} />
          </dd>
        </div>
        <div>
          <dt>Tax</dt>
          <dd>
            <Price cents={order.taxCents} />
          </dd>
        </div>
        <div>
          <dt>Total</dt>
          <dd>
            <Price cents={order.totalCents} />
          </dd>
        </div>
      </dl>
      <section>
        <h2>Shipping address</h2>
        <AddressSummary address={order.shippingAddress} />
      </section>
      <Button variant="secondary" onClick={() => router.push(`/orders/${order.id}/return`)}>
        Start a return
      </Button>
      <p>
        <Link href="/orders">Back to orders</Link>
      </p>
    </main>
  );
}
