import type { ReactNode } from 'react';

type RadioProps = {
  name: string;
  checked: boolean;
  onChange: () => void;
  label: ReactNode;
  hint?: ReactNode;
  disabled?: boolean;
};

export function Radio({ name, checked, onChange, label, hint, disabled = false }: RadioProps) {
  return (
    <label className="radio">
      <input
        type="radio"
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <span className="radio__label">{label}</span>
      {hint ? <span className="radio__hint">{hint}</span> : null}
    </label>
  );
}
