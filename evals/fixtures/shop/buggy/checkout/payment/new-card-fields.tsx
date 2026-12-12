import { Field } from '~/components/ui/field';
import { Input } from '~/components/ui/input';
import type { CardInput } from '~/lib/types';

type NewCardFieldsProps = {
  value: CardInput;
  onChange: (card: CardInput) => void;
};

export function NewCardFields({ value, onChange }: NewCardFieldsProps) {
  return (
    <div className="new-card">
      <Field label="Card number">
        <Input
          inputMode="numeric"
          autoComplete="cc-number"
          value={value.number}
          onChange={(event) => onChange({ ...value, number: event.target.value })}
        />
      </Field>
      <Field label="Expiry (MM/YY)">
        <Input
          inputMode="numeric"
          autoComplete="cc-exp"
          placeholder="MM/YY"
          value={value.expiry}
          onChange={(event) => onChange({ ...value, expiry: event.target.value })}
        />
      </Field>
      <Field label="Security code">
        <Input
          inputMode="numeric"
          autoComplete="cc-csc"
          value={value.cvc}
          onChange={(event) => onChange({ ...value, cvc: event.target.value })}
        />
      </Field>
    </div>
  );
}
