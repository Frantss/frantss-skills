import { formatCents } from '~/lib/money';

type PriceProps = {
  cents: number;
  className?: string;
};

export function Price({ cents, className }: PriceProps) {
  return <span className={`price${className ? ` ${className}` : ''}`}>{formatCents(cents)}</span>;
}
