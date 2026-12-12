import { AccountNav } from '~/components/common/account-nav';
import { PageHeader } from '~/components/common/page-header';
import { Alert } from '~/components/ui/alert';
import { Skeleton } from '~/components/ui/skeleton';
import { SavedCardRow } from '~/account/saved-card-row';
import { useAccountCards } from '~/account/use-account-cards';

export default function PaymentMethodsPage() {
  const { cards, loading, errors, remove, removing } = useAccountCards();

  return (
    <main>
      <PageHeader
        title="Saved cards"
        description="Cards you have saved for faster checkout. Expired or removed cards stay here until you delete them."
      />
      <AccountNav />
      {errors.length > 0 ? <Alert tone="error">{errors[0]?.message}</Alert> : null}
      {loading ? <Skeleton lines={3} /> : null}
      <ul className="saved-cards">
        {cards.map((card) => (
          <SavedCardRow
            key={card.id}
            card={card}
            removing={removing}
            onRemove={(id) => void remove(id)}
          />
        ))}
      </ul>
    </main>
  );
}
