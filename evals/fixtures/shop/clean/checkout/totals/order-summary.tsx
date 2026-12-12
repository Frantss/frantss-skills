import { Price } from '~/components/ui/price';
import type { Totals } from './compute-totals';

export function OrderSummary({ totals }: { totals: Totals }) {
  return (
    <dl className="order-summary">
      <div className="order-summary__row">
        <dt>Subtotal</dt>
        <dd>
          <Price cents={totals.subtotalCents} />
        </dd>
      </div>
      {totals.discountCents > 0 ? (
        <div className="order-summary__row">
          <dt>Discount</dt>
          <dd>
            -<Price cents={totals.discountCents} />
          </dd>
        </div>
      ) : null}
      <div className="order-summary__row">
        <dt>Shipping</dt>
        <dd>{totals.shippingCents === 0 ? 'Free' : <Price cents={totals.shippingCents} />}</dd>
      </div>
      <div className="order-summary__row">
        <dt>Tax</dt>
        <dd>
          <Price cents={totals.taxCents} />
        </dd>
      </div>
      <div className="order-summary__row order-summary__row--total">
        <dt>Total</dt>
        <dd>
          <Price cents={totals.totalCents} />
        </dd>
      </div>
    </dl>
  );
}
