import { Price } from '~/components/ui/price';
import type { OrderLine } from '~/lib/types';

export function OrderLineList({ lines }: { lines: OrderLine[] }) {
  return (
    <ul className="order-lines">
      {lines.map((line) => (
        <li key={line.id} className="order-lines__item">
          <span>
            {line.name} × {line.quantity}
          </span>
          <Price cents={line.priceCents * line.quantity} />
        </li>
      ))}
    </ul>
  );
}
