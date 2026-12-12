export type ApiError = { field?: string; message: string };
export type ApiResult<T> = { ok: true; data: T } | { ok: false; errors: ApiError[] };

async function request<T>(path: string, init: RequestInit): Promise<ApiResult<T>> {
  try {
    const response = await fetch(`/api${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init.headers },
    });
    const json = await response.json();
    if (!response.ok) return { ok: false, errors: json.errors ?? [{ message: 'Something went wrong.' }] };
    return { ok: true, data: json as T };
  } catch {
    return { ok: false, errors: [{ message: 'Network error. Check your connection and try again.' }] };
  }
}

export function apiGet<T>(path: string) {
  return request<T>(path, { method: 'GET' });
}

export function apiPost<T>(path: string, body: unknown) {
  return request<T>(path, { method: 'POST', body: JSON.stringify(body) });
}
