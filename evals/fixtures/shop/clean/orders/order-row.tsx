import Link from 'next/link';
import { formatDate } from '~/lib/dates';
import { Price } from '~/components/ui/price';
import type { OrderSummary } from '~/lib/types';
import { StatusBadge } from './status-badge';

export function OrderRow({ order }: { order: OrderSummary }) {
  return (
    <tr>
      <td>
        <Link href={`/orders/${order.id}`}>#{order.number}</Link>
      </td>
      <td>{formatDate(order.placedAt)}</td>
      <td>
        <StatusBadge status={order.status} />
      </td>
      <td>
        <Price cents={order.totalCents} />
      </td>
    </tr>
  );
}
