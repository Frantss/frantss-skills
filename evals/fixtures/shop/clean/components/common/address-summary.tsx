import type { Address } from '~/lib/types';

export function AddressSummary({ address }: { address: Address }) {
  return (
    <address className="address-summary">
      <span>{address.name}</span>
      <span>{address.line1}</span>
      {address.line2 ? <span>{address.line2}</span> : null}
      <span>
        {address.city}, {address.region} {address.postalCode}
      </span>
      <span>{address.country}</span>
    </address>
  );
}
