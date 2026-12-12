import { http } from '~/lib/http/client';
import type { ApiResult } from '~/lib/http/types';
import type { CartLine } from '~/lib/types';

export type CartResponse = {
  lines: CartLine[];
  updatedAt: string;
};

export function fetchCart(): Promise<ApiResult<CartResponse>> {
  return http.get<CartResponse>('/cart');
}

export function syncCart(lines: CartLine[]): Promise<ApiResult<CartResponse>> {
  return http.post<CartResponse>('/cart', {
    lines: lines.map((line) => ({
      productId: line.productId,
      quantity: line.quantity,
    })),
  });
}
