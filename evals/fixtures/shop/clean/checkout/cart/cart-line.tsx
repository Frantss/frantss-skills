import { Button } from '~/components/ui/button';
import { Price } from '~/components/ui/price';
import { QuantityStepper } from '~/components/common/quantity-stepper';
import type { CartLine as CartLineModel } from '~/lib/types';

type CartLineProps = {
  line: CartLineModel;
  onQuantityChange: (lineId: string, quantity: number) => void;
  onRemove: (lineId: string) => void;
};

export function CartLine({ line, onQuantityChange, onRemove }: CartLineProps) {
  return (
    <li className="cart-line">
      <div className="cart-line__info">
        <span className="cart-line__name">{line.name}</span>
        <span className="cart-line__unit">
          <Price cents={line.priceCents} /> each
        </span>
      </div>
      <QuantityStepper
        value={line.quantity}
        onChange={(quantity) => onQuantityChange(line.id, quantity)}
        min={1}
      />
      <div className="cart-line__total">
        <Price cents={line.priceCents * line.quantity} />
      </div>
      <Button variant="ghost" onClick={() => onRemove(line.id)}>
        Remove
      </Button>
    </li>
  );
}
