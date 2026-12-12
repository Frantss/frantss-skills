import { AddressSummary } from '~/components/common/address-summary';
import { Button } from '~/components/ui/button';
import type { SavedAddress } from '~/lib/types';

type AddressCardProps = {
  address: SavedAddress;
  onEdit: (address: SavedAddress) => void;
  onRemove: (address: SavedAddress) => void;
};

export function AddressCard({ address, onEdit, onRemove }: AddressCardProps) {
  return (
    <li className="address-card">
      <AddressSummary address={address} />
      <div className="address-card__actions">
        <Button variant="secondary" onClick={() => onEdit(address)}>
          Edit
        </Button>
        <Button variant="ghost" onClick={() => onRemove(address)}>
          Remove
        </Button>
      </div>
    </li>
  );
}
