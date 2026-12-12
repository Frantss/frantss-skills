import Link from 'next/link';
import { EmptyState } from '~/components/ui/empty-state';

export default function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      description="The page you were looking for has moved or no longer exists."
      action={<Link href="/shop">Back to the shop</Link>}
    />
  );
}
