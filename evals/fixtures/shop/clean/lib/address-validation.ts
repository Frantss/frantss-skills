import type { Address } from '~/lib/types';
import { isPostalCode, isRequired } from '~/lib/validation';

export type AddressErrors = Partial<Record<keyof Address, string>>;

export const emptyAddress: Address = {
  name: '',
  line1: '',
  line2: '',
  city: '',
  region: '',
  postalCode: '',
  country: 'United States',
};

export function validateAddress(address: Address): AddressErrors {
  const errors: AddressErrors = {};

  if (!isRequired(address.name)) errors.name = 'Enter the recipient name.';
  if (!isRequired(address.line1)) errors.line1 = 'Enter a street address.';
  if (!isRequired(address.city)) errors.city = 'Enter a city.';
  if (!isRequired(address.region)) errors.region = 'Enter a state or region.';
  if (!isPostalCode(address.postalCode)) errors.postalCode = 'Enter a valid postal code.';
  if (!isRequired(address.country)) errors.country = 'Enter a country.';

  return errors;
}
