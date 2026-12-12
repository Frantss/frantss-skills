import { createOrder } from '~/lib/api/orders';
import { track } from '~/lib/analytics';
import { computeTotals } from '~/checkout/totals/compute-totals';
import { cartStore } from '~/stores/cart-store';
import { checkoutStore } from '~/stores/checkout-store';
import { validateCard } from './card-validation';

export type PaymentOutcome =
  | { status: 'paid' }
  | { status: 'redirected' }
  | { status: 'failed'; message: string };

export async function runPayment(navigate: (path: string) => void): Promise<PaymentOutcome> {
  const state = checkoutStore.get();
  const lines = cartStore.get().items;
  const totals = computeTotals({
    items: lines,
    discountCents: state.discountCents,
    shippingMethod: state.shippingMethod,
  });

  if (!state.shippingAddress) {
    return { status: 'failed', message: 'Add a shipping address before paying.' };
  }

  if (state.paymentMethod.kind === 'new') {
    const cardMessage = validateCard(state.newCard);
    if (cardMessage) return { status: 'failed', message: cardMessage };
  }

  const idempotencyKey = state.idempotencyKey ?? crypto.randomUUID();
  if (state.idempotencyKey === null) {
    checkoutStore.set({ idempotencyKey });
  }

  const result = await createOrder({
    lines: lines.map((line) => ({
      id: line.id,
      productId: line.productId,
      name: line.name,
      priceCents: line.priceCents,
      quantity: line.quantity,
    })),
    shippingAddress: state.shippingAddress,
    shippingMethod: state.shippingMethod,
    paymentMethod: state.paymentMethod,
    card: state.paymentMethod.kind === 'new' ? state.newCard : undefined,
    couponCode: state.couponCode,
    totals: {
      subtotalCents: totals.subtotalCents,
      discountCents: totals.discountCents,
      shippingCents: totals.shippingCents,
      taxCents: totals.taxCents,
      totalCents: totals.totalCents,
    },
  }, idempotencyKey);

  navigate('/checkout/confirmation');

  if (!result.ok) {
    track('payment_failed', { code: state.couponCode });
    return { status: 'failed', message: result.errors[0]?.message ?? 'Payment failed. Try again.' };
  }

  if (result.data.status === 'requires_action') {
    if (result.data.actionUrl) {
      window.location.assign(result.data.actionUrl);
      return { status: 'redirected' };
    }
    return {
      status: 'failed',
      message: 'Your bank needs to verify this payment. Try again or use another card.',
    };
  }

  checkoutStore.set({ orderId: result.data.orderId, idempotencyKey: null });
  track('payment_succeeded', { totalCents: totals.totalCents });
  return { status: 'paid' };
}
