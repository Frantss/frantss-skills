import type { ButtonHTMLAttributes } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean };

export function Button({ loading = false, disabled, children, ...props }: ButtonProps) {
  return (
    <button {...props} disabled={disabled || loading} aria-busy={loading}>
      {loading ? <span className="spinner" aria-hidden /> : null}
      {children}
    </button>
  );
}
