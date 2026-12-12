import { Radio } from '~/components/ui/radio';
import { formatCardBrand, formatCardEnding } from '~/lib/format';
import { formatMonthYear } from '~/lib/dates';
import { isEnabled } from '~/lib/flags';
import type { PaymentMethod, PaymentMethodOption } from '~/lib/types';

type PaymentMethodListProps = {
  options: PaymentMethodOption[];
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
};

export function PaymentMethodList({ options, value, onChange }: PaymentMethodListProps) {
  return (
    <fieldset className="payment-methods">
      <legend>Payment method</legend>
      {isEnabled('savedCards')
        ? options.map((option) => (
            <Radio
              key={option.id}
              name="payment-method"
              checked={value.kind === 'saved' && value.cardId === option.id}
              onChange={() => onChange({ kind: 'saved', cardId: option.id })}
              label={`${formatCardBrand(option.brand)} ${formatCardEnding(option.last4)}`}
              hint={`Expires ${formatMonthYear(option.expiryMonth, option.expiryYear)}`}
            />
          ))
        : null}
      <Radio
        name="payment-method"
        checked={value.kind === 'new'}
        onChange={() => onChange({ kind: 'new' })}
        label="New card"
      />
    </fieldset>
  );
}
