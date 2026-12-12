import { AddressSummary } from '~/components/common/address-summary';
import type { Address, PaymentMethod, ShippingMethodId } from '~/lib/types';
import { shippingMethodLabel } from '~/checkout/totals/shipping-methods';

type ReviewDetailsProps = {
  address: Address;
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethod;
  savedCardLabel?: string;
};

export function ReviewDetails({
  address,
  shippingMethod,
  paymentMethod,
  savedCardLabel,
}: ReviewDetailsProps) {
  return (
    <div className="review-details">
      <section>
        <h2>Ship to</h2>
        <AddressSummary address={address} />
        <p>{shippingMethodLabel(shippingMethod)} shipping</p>
      </section>
      <section>
        <h2>Payment</h2>
        <p>
          {paymentMethod.kind === 'saved'
            ? savedCardLabel ?? 'Saved card'
            : 'New card'}
        </p>
      </section>
    </div>
  );
}
