import { useEffect, useState } from 'react';

const DEBOUNCE_MS = 250;

export function useProductSearch(initialTerm = '') {
  const [term, setTerm] = useState(initialTerm);
  const [query, setQuery] = useState(initialTerm.trim());

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(term.trim()), DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [term]);

  return { term, setTerm, query };
}
