import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from 'react';

type FieldProps = {
  label: string;
  error?: string | null;
  hint?: ReactNode;
  children: ReactNode;
};

export function Field({ label, error, hint, children }: FieldProps) {
  const id = useId();
  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<{ id?: string }>, { id })
    : children;

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <div className="field__control">{control}</div>
      {hint ? <p className="field__hint">{hint}</p> : null}
      {error ? (
        <p className="field__error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
