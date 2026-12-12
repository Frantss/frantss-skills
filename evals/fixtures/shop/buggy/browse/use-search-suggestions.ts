import { useEffect, useRef, useState } from 'react';
import { listSuggestions } from '~/lib/api/products';

const DEBOUNCE_MS = 200;

export function useSearchSuggestions(term: string) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const latestRequest = useRef(0);

  useEffect(() => {
    const trimmed = term.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      return;
    }

    let cancelled = false;
    const requestId = latestRequest.current + 1;
    latestRequest.current = requestId;

    const timer = window.setTimeout(() => {
      void listSuggestions(trimmed).then((result) => {
        if (cancelled || requestId !== latestRequest.current) return;
        setSuggestions(result.ok ? result.data : []);
      });
    }, DEBOUNCE_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [term]);

  return suggestions;
}
