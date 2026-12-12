import { useRouter } from 'next/router';
import { useState } from 'react';
import { track } from '~/lib/analytics';
import type { Address, ShippingMethodId } from '~/lib/types';
import { useCheckout, checkoutStore } from '~/stores/checkout-store';
import { emptyAddress, validateAddress, type AddressErrors } from '~/lib/address-validation';

export function useShippingForm() {
  const router = useRouter();
  const { shippingAddress, shippingMethod } = useCheckout();
  const [values, setValues] = useState<Address>(shippingAddress ?? emptyAddress);
  const [errors, setErrors] = useState<AddressErrors>({});

  function update(field: keyof Address, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function selectMethod(method: ShippingMethodId) {
    checkoutStore.set({ shippingMethod: method });
  }

  function submit() {
    const nextErrors = validateAddress(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    checkoutStore.set({ shippingAddress: values });
    track('shipping_completed', { method: shippingMethod });
    router.push('/checkout/payment');
  }

  return { values, errors, shippingMethod, update, selectMethod, submit };
}
