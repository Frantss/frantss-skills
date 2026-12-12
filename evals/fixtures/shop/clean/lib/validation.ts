export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isPostalCode(value: string) {
  return /^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/.test(value);
}

export function isPhone(value: string) {
  return /^\+?[\d\s()-]{7,}$/.test(value);
}

export function isRequired(value: string) {
  return value.trim().length > 0;
}

export function onlyDigits(value: string) {
  return value.replace(/\D/g, '');
}
