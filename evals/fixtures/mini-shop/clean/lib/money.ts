export function formatCents(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function toCents(dollars: number) {
  return Math.round(dollars * 100);
}
