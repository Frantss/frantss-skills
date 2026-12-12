import Link from 'next/link';
import { PageHeader } from '~/components/common/page-header';
import { Alert } from '~/components/ui/alert';
import { Skeleton } from '~/components/ui/skeleton';
import { PlanOptions } from '~/subscriptions/plan-options';
import { useSubscription } from '~/subscriptions/use-subscription';

export default function PlanPage() {
  const { subscription, loading, changePlan, savingPlan } = useSubscription();

  if (loading) return <Skeleton lines={4} />;

  if (!subscription) return <Alert tone="warning">You do not have a subscription yet.</Alert>;

  return (
    <main>
      <PageHeader title="Change plan" description="Switching takes effect at your next delivery." />
      <PlanOptions
        currentPlanId={subscription.planId}
        saving={savingPlan}
        onChange={(planId) => void changePlan(planId)}
      />
      <p>
        <Link href="/subscriptions">Back to subscription</Link>
      </p>
    </main>
  );
}
