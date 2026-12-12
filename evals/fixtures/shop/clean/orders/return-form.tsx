import { useState } from 'react';
import { Button } from '~/components/ui/button';
import { Field } from '~/components/ui/field';
import { Input } from '~/components/ui/input';
import { Select } from '~/components/ui/select';
import type { CreateReturnInput } from '~/lib/api/returns';
import type { OrderDetail, ReturnReason } from '~/lib/types';

const REASON_OPTIONS = [
  { value: 'damaged', label: 'Arrived damaged' },
  { value: 'wrong_item', label: 'Wrong item' },
  { value: 'not_as_expected', label: 'Not as expected' },
  { value: 'other', label: 'Other' },
];

type ReturnFormProps = {
  order: OrderDetail;
  submitting: boolean;
  onSubmit: (input: CreateReturnInput) => void;
};

export function ReturnForm({ order, submitting, onSubmit }: ReturnFormProps) {
  const [lineId, setLineId] = useState(order.lines[0]?.id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [reason, setReason] = useState<ReturnReason>('damaged');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  const line = order.lines.find((candidate) => candidate.id === lineId);

  function submit() {
    if (!line) {
      setError('Choose an item to return.');
      return;
    }
    if (quantity < 1 || quantity > line.quantity) {
      setError(`Choose between 1 and ${line.quantity}.`);
      return;
    }

    setError(null);
    onSubmit({
      orderId: order.id,
      lineId: line.id,
      quantity,
      reason,
      note: note.trim() || undefined,
    });
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <Field label="Item">
        <Select
          value={lineId}
          options={order.lines.map((candidate) => ({
            value: candidate.id,
            label: candidate.name,
          }))}
          onChange={(event) => {
            setLineId(event.target.value);
            setQuantity(1);
          }}
        />
      </Field>
      <Field label="Quantity">
        <Input
          type="number"
          min={1}
          max={line?.quantity ?? 1}
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
        />
      </Field>
      <Field label="Reason">
        <Select
          value={reason}
          options={REASON_OPTIONS}
          onChange={(event) => setReason(event.target.value as ReturnReason)}
        />
      </Field>
      <Field label="Anything else we should know?" error={error}>
        <textarea value={note} rows={4} onChange={(event) => setNote(event.target.value)} />
      </Field>
      <Button type="submit" loading={submitting}>
        Request return
      </Button>
    </form>
  );
}
