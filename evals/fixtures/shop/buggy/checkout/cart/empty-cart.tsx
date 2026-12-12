import Link from 'next/link';
import { EmptyState } from '~/components/ui/empty-state';

export function EmptyCart() {
  return (
    <EmptyState
      title="Your cart is empty"
      description="Add something from the shop to check out."
      action={<Link href="/shop">Back to the shop</Link>}
    />
  );
}
