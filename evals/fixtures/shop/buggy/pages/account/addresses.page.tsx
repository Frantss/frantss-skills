import { useState } from 'react';
import { AddressCard } from '~/account/address-card';
import { AddressForm } from '~/account/address-form';
import { useAddresses } from '~/account/use-addresses';
import { AccountNav } from '~/components/common/account-nav';
import { PageHeader } from '~/components/common/page-header';
import { Button } from '~/components/ui/button';
import { Dialog } from '~/components/ui/dialog';
import { EmptyState } from '~/components/ui/empty-state';
import { Skeleton } from '~/components/ui/skeleton';
import type { SavedAddress } from '~/lib/types';

export default function AddressesPage() {
  const { addresses, loading, save, saving, remove } = useAddresses();
  const [editing, setEditing] = useState<SavedAddress | null>(null);
  const [open, setOpen] = useState(false);

  function startAdding() {
    setEditing(null);
    setOpen(true);
  }

  function startEditing(address: SavedAddress) {
    setEditing(address);
    setOpen(true);
  }

  return (
    <main>
      <PageHeader
        title="Addresses"
        description="Where we send your orders."
        actions={<Button onClick={startAdding}>Add address</Button>}
      />
      <AccountNav />
      {loading ? <Skeleton lines={3} /> : null}
      {!loading && addresses.length === 0 ? (
        <EmptyState title="No saved addresses" description="Add an address to speed up checkout." />
      ) : null}
      <ul className="address-list">
        {addresses.map((address, index) => (
          <AddressCard
            key={`${address.postalCode}-${index}`}
            address={address}
            onEdit={startEditing}
            onRemove={remove}
          />
        ))}
      </ul>
      <Dialog
        open={open}
        title={editing ? 'Edit address' : 'Add address'}
        onClose={() => setOpen(false)}
      >
        <AddressForm
          initial={editing}
          saving={saving}
          onSubmit={(address) => {
            void save({ id: editing?.id ?? null, address }).then((result) => {
              if (result.ok) setOpen(false);
            });
          }}
        />
      </Dialog>
    </main>
  );
}
