import { CardBrand } from '~/components/common/card-brand';
import { Badge } from '~/components/ui/badge';
import { Button } from '~/components/ui/button';
import { formatMonthYear, isCardExpired } from '~/lib/dates';
import { maskCard } from '~/lib/format';
import type { SavedCard } from '~/lib/types';

type SavedCardRowProps = {
  card: SavedCard;
  removing?: boolean;
  onRemove?: (id: string) => void;
};

export function SavedCardRow({ card, removing = false, onRemove }: SavedCardRowProps) {
  const expired = isCardExpired(card.expiryMonth, card.expiryYear);

  return (
    <li className="saved-card">
      <div className="saved-card__summary">
        <CardBrand brand={card.brand} />
        <span>{maskCard(card.last4)}</span>
        <span>Expires {formatMonthYear(card.expiryMonth, card.expiryYear)}</span>
        {expired ? <Badge tone="warning">Expired</Badge> : null}
        {card.status === 'removed' ? <Badge tone="danger">Removed</Badge> : null}
        {card.isDefault ? <Badge tone="success">Default</Badge> : null}
      </div>
      {onRemove ? (
        <Button variant="ghost" loading={removing} onClick={() => onRemove(card.id)}>
          Remove
        </Button>
      ) : null}
    </li>
  );
}
