import { Price } from '~/components/ui/price';
import type { CartLine } from '~/lib/types';
import { truncate } from '~/lib/format';

export function ReviewLines({ lines }: { lines: CartLine[] }) {
  return (
    <ul className="review-lines">
      {lines.map((line) => (
        <li key={line.id} className="review-lines__item">
          <span>
            {truncate(line.name, 48)} × {line.quantity}
          </span>
          <Price cents={line.priceCents * line.quantity} />
        </li>
      ))}
    </ul>
  );
}
