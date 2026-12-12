import { ConfirmationPanel } from '~/checkout/confirmation/confirmation-panel';
import { useConfirmation } from '~/checkout/confirmation/use-confirmation';

export default function ConfirmationPage() {
  const { orderId, totalCents } = useConfirmation();

  if (!orderId) return null;

  return <ConfirmationPanel orderId={orderId} totalCents={totalCents} />;
}
