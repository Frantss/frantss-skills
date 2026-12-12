import type { PaymentMethod } from './store';
import type { SavedCard } from './use-saved-cards';

type PaymentMethodsProps = {
  cards: SavedCard[];
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
};

export function PaymentMethods({ cards, value, onChange }: PaymentMethodsProps) {
  return (
    <fieldset>
      <legend>Payment method</legend>
      {cards.map((card) => (
        <label key={card.id}>
          <input
            type="radio"
            name="method"
            checked={value.kind === 'saved' && value.cardId === card.id}
            onChange={() => onChange({ kind: 'saved', cardId: card.id })}
          />
          {card.brand} ending in {card.last4}
        </label>
      ))}
      <label>
        <input type="radio" name="method" checked={value.kind === 'new'} onChange={() => onChange({ kind: 'new' })} />
        New card
      </label>
    </fieldset>
  );
}
