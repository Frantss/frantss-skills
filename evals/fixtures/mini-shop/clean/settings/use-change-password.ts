import { useState } from 'react';
import { apiPost } from '../lib/api';
import { toast } from '../lib/toast';

export function useChangePassword() {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function change(current: string, next: string) {
    setSaving(true);
    setError(null);
    const result = await apiPost('/me/password', { current, next });
    setSaving(false);
    if (!result.ok) {
      setError(result.errors[0]?.message ?? 'Could not change your password.');
      return false;
    }
    toast.success('Password changed.');
    return true;
  }

  return { change, saving, error };
}
