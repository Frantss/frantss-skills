import { BackToShop } from './back-to-shop';

type ConfirmationPanelProps = {
  orderId: string;
  totalCents: number;
};

export function ConfirmationPanel({ orderId, totalCents }: ConfirmationPanelProps) {
  return (
    <main className="confirmation">
      <h1>Order placed</h1>
      <p>Order #{orderId}</p>
      <p>You paid ${totalCents / 100}.</p>
      <BackToShop />
    </main>
  );
}
