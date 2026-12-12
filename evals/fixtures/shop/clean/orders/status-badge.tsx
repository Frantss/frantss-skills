import { Badge } from '~/components/ui/badge';
import type { OrderStatus } from '~/lib/types';

const TONES: Record<OrderStatus, 'neutral' | 'success' | 'warning' | 'danger'> = {
  paid: 'neutral',
  shipped: 'warning',
  delivered: 'success',
  refunded: 'danger',
};

const LABELS: Record<OrderStatus, string> = {
  paid: 'Paid',
  shipped: 'Shipped',
  delivered: 'Delivered',
  refunded: 'Refunded',
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <Badge tone={TONES[status]}>{LABELS[status]}</Badge>;
}
