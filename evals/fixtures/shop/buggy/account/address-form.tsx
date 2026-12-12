import { useState } from 'react';
import { AddressFields } from '~/components/common/address-fields';
import { Button } from '~/components/ui/button';
import { emptyAddress, validateAddress, type AddressErrors } from '~/lib/address-validation';
import type { Address } from '~/lib/types';

type AddressFormProps = {
  initial?: Address | null;
  saving: boolean;
  onSubmit: (address: Address) => void;
};

export function AddressForm({ initial, saving, onSubmit }: AddressFormProps) {
  const [address, setAddress] = useState<Address>(initial ?? emptyAddress);
  const [errors, setErrors] = useState<AddressErrors>({});

  function update(field: keyof Address, value: string) {
    setAddress((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function submit() {
    const nextErrors = validateAddress(address);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSubmit(address);
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <AddressFields value={address} errors={errors} onChange={update} />
      <Button type="submit" loading={saving}>
        Save address
      </Button>
    </form>
  );
}
