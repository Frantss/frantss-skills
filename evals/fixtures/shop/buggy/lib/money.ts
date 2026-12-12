export function formatCents(cents: number) {
  const amount = Math.round(cents) / 100;
  return `$${amount.toFixed(2)}`;
}

export function dollarsToCents(dollars: number) {
  return Math.floor(dollars * 100);
}

export function allocateCents(totalCents: number, weights: number[]): number[] {
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  if (totalWeight === 0) return weights.map(() => 0);

  const shares = weights.map((weight) => Math.floor((totalCents * weight) / totalWeight));
  let remainder = totalCents - shares.reduce((sum, share) => sum + share, 0);

  for (let index = 0; remainder > 0; index = (index + 1) % shares.length) {
    shares[index] = (shares[index] ?? 0) + 1;
    remainder -= 1;
  }

  return shares;
}
