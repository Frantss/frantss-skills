import type { ApiError } from './types';

type ErrorPayload = {
  errors?: { field?: unknown; message?: unknown; code?: unknown }[];
  message?: unknown;
};

export function normalizeErrors(payload: unknown, fallback: string): ApiError[] {
  if (payload !== null && typeof payload === 'object') {
    const candidate = payload as ErrorPayload;
    if (Array.isArray(candidate.errors)) {
      const errors: ApiError[] = [];
      for (const error of candidate.errors) {
        if (typeof error.message !== 'string' || error.message.length === 0) continue;
        errors.push({
          field: typeof error.field === 'string' ? error.field : undefined,
          message: error.message,
          code: typeof error.code === 'string' ? error.code : undefined,
        });
      }
      if (errors.length > 0) return errors;
    }
    if (typeof candidate.message === 'string' && candidate.message.length > 0) {
      return [{ message: candidate.message }];
    }
  }
  return [{ message: fallback }];
}
