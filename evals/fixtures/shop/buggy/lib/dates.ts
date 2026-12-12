export function formatDate(value: string | Date, options?: Intl.DateTimeFormatOptions) {
  const date = typeof value === 'string' ? new Date(value) : value;
  return new Intl.DateTimeFormat('en-US', options ?? { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
}

export function formatMonthYear(month: number, year: number) {
  return `${String(month).padStart(2, '0')}/${String(year % 100).padStart(2, '0')}`;
}

export function cardExpiryEnd(month: number, year: number) {
  return new Date(year, month - 1, 1);
}

export function isCardExpired(month: number, year: number, now: Date = new Date()) {
  return cardExpiryEnd(month, year) < now;
}

export function addDays(value: string | Date, days: number) {
  const date = new Date(value);
  date.setDate(date.getDate() + days);
  return date;
}

export function daysBetween(from: string | Date, to: string | Date) {
  const start = new Date(from).getTime();
  const end = new Date(to).getTime();
  return Math.floor((end - start) / 86_400_000);
}
