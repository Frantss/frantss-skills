import { Radio } from '~/components/ui/radio';
import { Price } from '~/components/ui/price';
import type { ShippingMethodId } from '~/lib/types';
import { SHIPPING_METHODS } from '~/checkout/totals/shipping-methods';

type ShippingOptionsProps = {
  value: ShippingMethodId;
  onChange: (method: ShippingMethodId) => void;
};

export function ShippingOptions({ value, onChange }: ShippingOptionsProps) {
  return (
    <fieldset className="shipping-options">
      <legend>Shipping method</legend>
      {SHIPPING_METHODS.map((method) => (
        <Radio
          key={method.id}
          name="shipping"
          checked={value === method.id}
          onChange={() => onChange(method.id)}
          label={
            <span>
              {method.label} · {method.description}
            </span>
          }
          hint={<Price cents={method.priceCents} />}
        />
      ))}
    </fieldset>
  );
}
