import { env } from '~/lib/env';
import { log } from '~/lib/logger';
import { normalizeErrors } from './errors';
import { authInterceptor, idempotencyInterceptor, requestIdInterceptor } from './interceptors';
import { resolveRetryCount, retryDelayMs, shouldRetry } from './retry';
import type { ApiResult, HttpMethod, Interceptor, RequestContext, RequestOptions } from './types';

const DEFAULT_TIMEOUT_MS = 15_000;

const interceptors: Interceptor[] = [authInterceptor, requestIdInterceptor, idempotencyInterceptor];

function createContext(path: string, method: HttpMethod, options: RequestOptions): RequestContext {
  return {
    path,
    method,
    headers: {
      Accept: 'application/json',
      ...(options.body === undefined ? {} : { 'Content-Type': 'application/json' }),
      ...options.headers,
    },
    body: options.body,
    auth: options.auth ?? true,
    idempotency: options.idempotency ?? false,
    requestId: crypto.randomUUID(),
  };
}

function applyInterceptors(context: RequestContext) {
  return interceptors.reduce((current, interceptor) => interceptor(current), context);
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function dispatch<T>(context: RequestContext, timeoutMs: number): Promise<ApiResult<T>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${env.apiBasePath}${context.path}`, {
      method: context.method,
      headers: context.headers,
      body: context.body === undefined ? undefined : JSON.stringify(context.body),
      signal: controller.signal,
      credentials: 'same-origin',
    });
    const payload: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        errors: normalizeErrors(payload, 'Something went wrong.'),
      };
    }
    return { ok: true, data: payload as T };
  } catch {
    const timedOut = controller.signal.aborted;
    return {
      ok: false,
      status: 0,
      errors: [
        {
          message: timedOut
            ? 'The request timed out. Try again.'
            : 'Network error. Check your connection and try again.',
        },
      ],
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
  const method = options.method ?? 'GET';
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const retries = resolveRetryCount(method, options);
  const context = createContext(path, method, options);
  const send = () => {
    const headers = { ...context.headers };
    delete headers['Idempotency-Key'];
    return dispatch<T>(applyInterceptors({ ...context, headers }), timeoutMs);
  };

  let result = await send();
  for (let attempt = 0; attempt < retries; attempt += 1) {
    if (!shouldRetry(result)) break;
    await wait(retryDelayMs(attempt));
    log('debug', 'Retrying request', { path, attempt: attempt + 1 });
    result = await send();
  }
  return result;
}

export const http = {
  get: <T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<T>(path, { ...options, method: 'GET' }),
  post: <T>(path: string, body: unknown, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<T>(path, { ...options, method: 'POST', body }),
  patch: <T>(path: string, body: unknown, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<T>(path, { ...options, method: 'PATCH', body }),
  delete: <T>(path: string, options?: Omit<RequestOptions, 'method'>) =>
    request<T>(path, { ...options, method: 'DELETE' }),
};
