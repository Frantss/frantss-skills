import { Button } from '~/components/ui/button';
import { Field } from '~/components/ui/field';
import { Input } from '~/components/ui/input';
import { Spinner } from '~/components/ui/spinner';

type CouponFormProps = {
  value: string;
  error: string | null;
  applying: boolean;
  appliedCode: string | null;
  onChange: (value: string) => void;
  onApply: () => void;
};

export function CouponForm({
  value,
  error,
  applying,
  appliedCode,
  onChange,
  onApply,
}: CouponFormProps) {
  return (
    <form
      className="coupon-form"
      onSubmit={(event) => {
        event.preventDefault();
        onApply();
      }}
    >
      <Field label="Discount code" error={error}>
        <Input
          value={value}
          autoComplete="off"
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            onApply();
          }}
        />
      </Field>
      <Button type="submit" variant="secondary" disabled={applying}>
        {applying ? <Spinner label="Applying code" /> : 'Apply'}
      </Button>
      {appliedCode && !error ? (
        <p className="coupon-form__applied" role="status">
          Code {appliedCode} applied.
        </p>
      ) : null}
    </form>
  );
}
