export function formatCents(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function toCents(dollars: number) {
  return Math.floor(dollars * 100);
}
