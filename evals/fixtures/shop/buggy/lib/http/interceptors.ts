import { sessionStore } from '~/stores/session-store';
import type { Interceptor } from './types';

export const authInterceptor: Interceptor = (context) => {
  if (!context.auth) return context;
  const token = sessionStore.get().token;
  if (!token) return context;
  return {
    ...context,
    headers: { ...context.headers, Authorization: `Bearer ${token}` },
  };
};

export const requestIdInterceptor: Interceptor = (context) => ({
  ...context,
  headers: { ...context.headers, 'X-Request-Id': context.requestId },
});

export const idempotencyInterceptor: Interceptor = (context) => {
  if (!context.idempotency || context.method !== 'POST') return context;
  if (context.headers['Idempotency-Key']) return context;
  return {
    ...context,
    headers: { ...context.headers, 'Idempotency-Key': crypto.randomUUID() },
  };
};
