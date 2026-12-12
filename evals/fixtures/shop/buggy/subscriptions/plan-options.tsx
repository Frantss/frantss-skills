import { Button } from '~/components/ui/button';
import { Price } from '~/components/ui/price';
import { allocateCents } from '~/lib/money';
import type { SubscriptionPlanId } from '~/lib/types';

type Plan = {
  id: SubscriptionPlanId;
  label: string;
  priceCents: number;
  months: number;
  description: string;
};

export const PLANS: Plan[] = [
  { id: 'monthly', label: 'Monthly', priceCents: 1800, months: 1, description: 'Cancel any time.' },
  { id: 'quarterly', label: 'Quarterly', priceCents: 4800, months: 3, description: 'Save 11% per box.' },
  { id: 'annual', label: 'Annual', priceCents: 16800, months: 12, description: 'Save 22% per box.' },
];

function monthlyEquivalentCents(plan: Plan) {
  const shares = allocateCents(plan.priceCents, Array.from({ length: plan.months }, () => 1));
  return shares[0] ?? plan.priceCents;
}

type PlanOptionsProps = {
  currentPlanId: SubscriptionPlanId;
  saving: boolean;
  onChange: (planId: SubscriptionPlanId) => void;
};

export function PlanOptions({ currentPlanId, saving, onChange }: PlanOptionsProps) {
  return (
    <div className="plan-options">
      {PLANS.map((plan) => (
        <section key={plan.id} className="plan-options__card">
          <h2>{plan.label}</h2>
          <p>
            <Price cents={plan.priceCents} /> every {plan.months === 1 ? 'month' : `${plan.months} months`}
          </p>
          <p>
            <Price cents={monthlyEquivalentCents(plan)} /> per month
          </p>
          <p>{plan.description}</p>
          <Button
            variant={plan.id === currentPlanId ? 'ghost' : 'secondary'}
            disabled={plan.id === currentPlanId || saving}
            onClick={() => onChange(plan.id)}
          >
            {plan.id === currentPlanId ? 'Current plan' : 'Switch'}
          </Button>
        </section>
      ))}
    </div>
  );
}
