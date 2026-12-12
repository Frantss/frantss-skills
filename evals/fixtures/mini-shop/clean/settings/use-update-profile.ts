import { useState } from 'react';
import { apiPost } from '../lib/api';
import { toast } from '../lib/toast';
import type { User } from '../lib/use-session';
import type { ProfileInput } from './validate-profile';

export function useUpdateProfile(onSaved: (user: User) => void) {
  const [saving, setSaving] = useState(false);

  async function save(input: ProfileInput) {
    setSaving(true);
    const result = await apiPost<User>('/me', input);
    setSaving(false);
    if (result.ok) onSaved(result.data);
    toast.success('Profile saved.');
  }

  return { save, saving };
}
