import { useEffect, useState } from 'react';
import { Button } from '../../components/button';
import { FieldError } from '../../components/field-error';
import { useSession } from '../../lib/use-session';
import { useUpdateProfile } from '../../settings/use-update-profile';
import { validateProfile, type ProfileInput } from '../../settings/validate-profile';

export default function ProfilePage() {
  const { user, loading, setUser } = useSession();
  const [form, setForm] = useState<ProfileInput>({ name: '', email: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof ProfileInput, string>>>({});
  const { save, saving } = useUpdateProfile(setUser);

  useEffect(() => {
    if (user) setForm({ name: user.name, email: user.email });
  }, [user]);

  async function onSubmit() {
    const nextErrors = validateProfile(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    await save(form);
  }

  if (loading) return <p>Loading…</p>;

  return (
    <main>
      <h1>Profile</h1>
      <label>
        Name
        <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
      </label>
      <FieldError message={errors.name} />
      <label>
        Email
        <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
      </label>
      <FieldError message={errors.email} />
      <Button loading={saving} onClick={onSubmit}>
        Save
      </Button>
    </main>
  );
}
