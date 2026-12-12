import Link from 'next/link';
import { useState } from 'react';
import { PageHeader } from '~/components/common/page-header';
import { Button } from '~/components/ui/button';
import { Dialog } from '~/components/ui/dialog';
import { EmptyState } from '~/components/ui/empty-state';
import { Skeleton } from '~/components/ui/skeleton';
import { PlanCard } from '~/subscriptions/plan-card';
import { useSubscription } from '~/subscriptions/use-subscription';

export default function SubscriptionsPage() {
  const { subscription, loading, cancel, cancelling } = useSubscription();
  const [confirming, setConfirming] = useState(false);

  if (loading) return <Skeleton lines={4} />;

  if (!subscription) {
    return (
      <EmptyState
        title="No subscription"
        description="Subscribe to get a box of essentials every month."
        action={<Link href="/shop">Browse the shop</Link>}
      />
    );
  }

  return (
    <main>
      <PageHeader
        title="Your subscription"
        description="Change your plan or take a break."
        actions={<Link href="/subscriptions/plan">Manage plan</Link>}
      />
      <PlanCard subscription={subscription} />
      <Button variant="ghost" onClick={() => setConfirming(true)}>
        Cancel subscription
      </Button>
      <Dialog open={confirming} title="Cancel subscription" onClose={() => setConfirming(false)}>
        <p>You can restart any time. Any boxes already paid for will still be delivered.</p>
        <Button
          variant="danger"
          loading={cancelling}
          onClick={() => {
            void cancel(undefined).then((result) => {
              if (result.ok) setConfirming(false);
            });
          }}
        >
          Cancel subscription
        </Button>
      </Dialog>
    </main>
  );
}
