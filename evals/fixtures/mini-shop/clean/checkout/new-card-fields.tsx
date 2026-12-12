import type { NewCard } from './validate-card';

export function NewCardFields({ value, onChange }: { value: NewCard; onChange: (card: NewCard) => void }) {
  return (
    <div className="new-card">
      <label>
        Card number
        <input inputMode="numeric" value={value.number} onChange={(event) => onChange({ ...value, number: event.target.value })} />
      </label>
      <label>
        Expiry (MM/YY)
        <input value={value.expiry} onChange={(event) => onChange({ ...value, expiry: event.target.value })} />
      </label>
      <label>
        Security code
        <input inputMode="numeric" value={value.cvc} onChange={(event) => onChange({ ...value, cvc: event.target.value })} />
      </label>
    </div>
  );
}
