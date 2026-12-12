import { Price } from '~/components/ui/price';
import type { Totals } from '~/checkout/totals/compute-totals';
import { OrderSummary } from '~/checkout/totals/order-summary';

export function ReviewSummary({ totals }: { totals: Totals }) {
  return (
    <section className="review-summary">
      <h2>Order total</h2>
      <OrderSummary totals={totals} />
      <p className="review-summary__note">
        You will be charged <Price cents={totals.totalCents} /> when you press Pay.
      </p>
    </section>
  );
}
