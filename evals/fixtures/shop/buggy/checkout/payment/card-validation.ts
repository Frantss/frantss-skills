import { isCardExpired } from '~/lib/dates';
import type { CardInput } from '~/lib/types';

export function validateCard(card: CardInput): string | null {
  const digits = card.number.replace(/\s/g, '');
  if (!/^\d{13,19}$/.test(digits)) return 'Enter a valid card number.';

  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry)) {
    return 'Enter the expiry date as MM/YY.';
  }

  const month = Number(card.expiry.slice(0, 2));
  const year = 2000 + Number(card.expiry.slice(3));
  if (isCardExpired(month, year)) return 'This card has expired.';

  if (!/^\d{3,4}$/.test(card.cvc)) return 'Enter the 3 or 4 digit security code.';

  return null;
}
