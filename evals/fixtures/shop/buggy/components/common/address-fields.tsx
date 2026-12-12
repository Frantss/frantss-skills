import { Field } from '~/components/ui/field';
import { Input } from '~/components/ui/input';
import type { AddressErrors } from '~/lib/address-validation';
import type { Address } from '~/lib/types';

type AddressFieldsProps = {
  value: Address;
  errors: AddressErrors;
  onChange: (field: keyof Address, value: string) => void;
};

export function AddressFields({ value, errors, onChange }: AddressFieldsProps) {
  return (
    <div className="address-fields">
      <Field label="Full name" error={errors.name}>
        <Input
          value={value.name}
          autoComplete="name"
          onChange={(event) => onChange('name', event.target.value)}
        />
      </Field>
      <Field label="Street address" error={errors.line1}>
        <Input
          value={value.line1}
          autoComplete="address-line1"
          onChange={(event) => onChange('line1', event.target.value)}
        />
      </Field>
      <Field label="Apartment, suite, etc. (optional)" error={errors.line2}>
        <Input
          value={value.line2 ?? ''}
          autoComplete="address-line2"
          onChange={(event) => onChange('line2', event.target.value)}
        />
      </Field>
      <Field label="City" error={errors.city}>
        <Input
          value={value.city}
          autoComplete="address-level2"
          onChange={(event) => onChange('city', event.target.value)}
        />
      </Field>
      <Field label="State or region" error={errors.region}>
        <Input
          value={value.region}
          autoComplete="address-level1"
          onChange={(event) => onChange('region', event.target.value)}
        />
      </Field>
      <Field label="Postal code" error={errors.postalCode}>
        <Input
          value={value.postalCode}
          autoComplete="postal-code"
          onChange={(event) => onChange('postalCode', event.target.value)}
        />
      </Field>
      <Field label="Country" error={errors.country}>
        <Input
          value={value.country}
          autoComplete="country-name"
          onChange={(event) => onChange('country', event.target.value)}
        />
      </Field>
    </div>
  );
}
