const BRAND_LABELS: Record<string, string> = {
  visa: 'Visa',
  mastercard: 'Mastercard',
  amex: 'American Express',
  discover: 'Discover',
};

export function formatCardBrand(brand: string) {
  return BRAND_LABELS[brand.toLowerCase()] ?? brand;
}

export function formatCardEnding(last4: string) {
  return `ending in ${last4}`;
}

export function maskCard(last4: string) {
  return `•••• ${last4}`;
}

export function truncate(value: string, maxLength: number) {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, Math.max(0, maxLength - 1))}…`;
}

export function titleCase(value: string) {
  return value
    .split(' ')
    .map((word) => (word.length === 0 ? word : word[0]!.toUpperCase() + word.slice(1).toLowerCase()))
    .join(' ');
}

export function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return count === 1 ? singular : plural;
}
