import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { track } from '~/lib/analytics';
import type { Address, ShippingMethodId } from '~/lib/types';
import { useCheckout, checkoutStore } from '~/stores/checkout-store';
import { emptyAddress, validateAddress, type AddressErrors } from '~/lib/address-validation';
import { FREE_SHIPPING_THRESHOLD_CENTS } from '~/checkout/totals/shipping-methods';
import { useCart } from '~/stores/cart-store';
import { selectSubtotalCents } from '~/stores/selectors/cart';

export function useShippingForm() {
  const router = useRouter();
  const { shippingAddress, shippingMethod, discountCents } = useCheckout();
  const { items } = useCart();
  const [values, setValues] = useState<Address>(shippingAddress ?? emptyAddress);
  const [errors, setErrors] = useState<AddressErrors>({});

  useEffect(() => {
    const discountedSubtotalCents = selectSubtotalCents(items) - discountCents;
    if (discountedSubtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS) return;
    if (checkoutStore.get().shippingMethod === 'standard') return;
    checkoutStore.set({ shippingMethod: 'standard' });
  }, [items, discountCents]);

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
