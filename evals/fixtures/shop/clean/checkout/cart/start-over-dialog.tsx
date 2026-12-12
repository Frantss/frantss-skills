import { Button } from '~/components/ui/button';
import { Dialog } from '~/components/ui/dialog';

type StartOverDialogProps = {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function StartOverDialog({ open, onCancel, onConfirm }: StartOverDialogProps) {
  return (
    <Dialog open={open} title="Start over?" onClose={onCancel}>
      <p>This clears your cart, discount and checkout details.</p>
      <div className="dialog__actions">
        <Button variant="ghost" onClick={onCancel}>
          Keep my cart
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          Start over
        </Button>
      </div>
    </Dialog>
  );
}
