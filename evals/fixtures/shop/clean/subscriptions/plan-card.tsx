import { Badge } from '~/components/ui/badge';
import { Price } from '~/components/ui/price';
import { addDays, formatDate } from '~/lib/dates';
import type { Subscription, SubscriptionPlanId } from '~/lib/types';

const PLAN_LABELS: Record<SubscriptionPlanId, string> = {
  monthly: 'Monthly box',
  quarterly: 'Quarterly box',
  annual: 'Annual box',
};

const STATUS_TONES = {
  active: 'success',
  paused: 'warning',
  cancelled: 'danger',
} as const;

export function PlanCard({ subscription }: { subscription: Subscription }) {
  const nextCharge = addDays(subscription.currentPeriodEnd, 30);

  return (
    <section className="plan-card">
      <div className="plan-card__header">
        <h2>{PLAN_LABELS[subscription.planId]}</h2>
        <Badge tone={STATUS_TONES[subscription.status]}>{subscription.status}</Badge>
      </div>
      <p>
        <Price cents={subscription.priceCents} /> per delivery
      </p>
      <p>Next charge on {formatDate(nextCharge)}</p>
      <p>Member since {formatDate(subscription.startedAt)}</p>
    </section>
  );
}
