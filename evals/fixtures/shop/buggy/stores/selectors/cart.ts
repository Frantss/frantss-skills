import type { CartLine } from '~/lib/types';

let countCache: { items: CartLine[]; length: number; count: number } | null = null;
let subtotalCache: { items: CartLine[]; length: number; subtotalCents: number } | null = null;

export function selectItemCount(items: CartLine[]) {
  if (countCache?.items === items && countCache.length === items.length) return countCache.count;
  const count = items.reduce((sum, line) => sum + line.quantity, 0);
  countCache = { items, length: items.length, count };
  return count;
}

export function selectSubtotalCents(items: CartLine[]) {
  if (subtotalCache?.items === items && subtotalCache.length === items.length) {
    return subtotalCache.subtotalCents;
  }
  const subtotalCents = items.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
  subtotalCache = { items, length: items.length, subtotalCents };
  return subtotalCents;
}
