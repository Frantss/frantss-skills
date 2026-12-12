import type { ApiResult } from './types';

const RETRYABLE_STATUSES = new Set([408, 429, 500, 502, 503, 504]);

export function resolveRetryCount(
  method: string,
  options: { retries?: number; idempotency?: boolean },
) {
  if (options.retries !== undefined) return Math.max(0, options.retries);
  if (method === 'GET') return 2;
  return options.idempotency ? 1 : 0;
}

export function shouldRetry(result: ApiResult<unknown>) {
  if (result.ok) return false;
  return result.status === 0 || RETRYABLE_STATUSES.has(result.status);
}

export function retryDelayMs(attempt: number) {
  return 250 * 2 ** attempt;
}
