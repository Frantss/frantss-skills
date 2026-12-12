import { formatCents } from '../lib/money';
import type { Totals } from './totals';

export function OrderSummary({ totals }: { totals: Totals }) {
  return (
    <dl className="order-summary">
      <dt>Subtotal</dt>
      <dd>{formatCents(totals.subtotalCents)}</dd>
      {totals.discountCents > 0 ? (
        <>
          <dt>Discount</dt>
          <dd>-{formatCents(totals.discountCents)}</dd>
        </>
      ) : null}
      <dt>Tax</dt>
      <dd>{formatCents(totals.taxCents)}</dd>
      <dt>Total</dt>
      <dd>{formatCents(totals.totalCents)}</dd>
    </dl>
  );
}
