import { useCallback, useEffect, useRef, useState } from 'react';
import type { ApiError, ApiResult } from '~/lib/http/types';

type MutationCallbacks<TResult> = {
  onSuccess?: (data: TResult) => void;
  onError?: (errors: ApiError[]) => void;
};

export function useMutation<TInput, TResult>(
  mutationFn: (input: TInput) => Promise<ApiResult<TResult>>,
  callbacks: MutationCallbacks<TResult> = {},
) {
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<ApiError[]>([]);
  const callbacksRef = useRef(callbacks);

  useEffect(() => {
    callbacksRef.current = callbacks;
  });

  const mutate = useCallback(
    async (input: TInput) => {
      setPending(true);
      setErrors([]);
      const result = await mutationFn(input);
      setPending(false);

      if (result.ok) {
        callbacksRef.current.onSuccess?.(result.data);
        return { ok: true as const, data: result.data };
      }

      setErrors(result.errors);
      callbacksRef.current.onError?.(result.errors);
      return { ok: false as const, errors: result.errors };
    },
    [mutationFn],
  );

  return { mutate, pending, errors };
}
