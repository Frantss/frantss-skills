export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type ApiError = {
  field?: string;
  message: string;
  code?: string;
};

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; errors: ApiError[] };

export type RequestOptions = {
  method?: HttpMethod;
  body?: unknown;
  headers?: Record<string, string>;
  auth?: boolean;
  idempotency?: boolean;
  retries?: number;
  timeoutMs?: number;
};

export type RequestContext = {
  path: string;
  method: HttpMethod;
  headers: Record<string, string>;
  body: unknown;
  auth: boolean;
  idempotency: boolean;
  requestId: string;
};

export type Interceptor = (context: RequestContext) => RequestContext;
