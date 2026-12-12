import { isEmail, isPhone } from '~/lib/validation';

export type ProfileDraft = {
  name: string;
  email: string;
  phone: string;
};

export type ProfileErrors = Partial<Record<keyof ProfileDraft, string>>;

export function validateProfile(draft: ProfileDraft): ProfileErrors {
  const errors: ProfileErrors = {};

  if (draft.name.trim().length < 2) errors.name = 'Enter your name.';
  if (!isEmail(draft.email)) errors.email = 'Enter a valid email address.';
  if (draft.phone.trim().length > 0 && !isPhone(draft.phone)) {
    errors.phone = 'Enter a valid phone number.';
  }

  return errors;
}
