import { useState } from 'react';
import { Button } from '~/components/ui/button';
import { Field } from '~/components/ui/field';
import { Input } from '~/components/ui/input';
import type { ProfileInput } from '~/lib/api/account';
import type { User } from '~/lib/types';
import { validateProfile, type ProfileDraft, type ProfileErrors } from './validate-profile';

type ProfileFormProps = {
  user: User;
  saving: boolean;
  onSave: (input: ProfileInput) => void;
};

export function ProfileForm({ user, saving, onSave }: ProfileFormProps) {
  const [draft, setDraft] = useState<ProfileDraft>({
    name: user.name,
    email: user.email,
    phone: user.phone ?? '',
  });
  const [errors, setErrors] = useState<ProfileErrors>({});

  function update(field: keyof ProfileDraft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function submit() {
    const nextErrors = validateProfile(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSave({
      name: draft.name.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim() || undefined,
    });
  }

  return (
    <form
      className="profile-form"
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <Field label="Name" error={errors.name}>
        <Input value={draft.name} autoComplete="name" onChange={(event) => update('name', event.target.value)} />
      </Field>
      <Field label="Email" error={errors.email}>
        <Input
          value={draft.email}
          type="email"
          autoComplete="email"
          onChange={(event) => update('email', event.target.value)}
        />
      </Field>
      <Field label="Phone (optional)" error={errors.phone}>
        <Input
          value={draft.phone}
          type="tel"
          autoComplete="tel"
          onChange={(event) => update('phone', event.target.value)}
        />
      </Field>
      <Button type="submit" loading={saving}>
        Save
      </Button>
    </form>
  );
}
