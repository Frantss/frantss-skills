import { useEffect, useState } from 'react';
import { apiGet } from '../lib/api';

export type SavedCard = { id: string; brand: string; last4: string };

export function useSavedCards() {
  const [cards, setCards] = useState<SavedCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    apiGet<SavedCard[]>('/me/cards').then((result) => {
      if (cancelled) return;
      setCards(result.ok ? result.data : []);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { cards, loading };
}
