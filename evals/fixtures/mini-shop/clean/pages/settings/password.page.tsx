import { useState } from 'react';
import { Button } from '../../components/button';
import { FieldError } from '../../components/field-error';
import { useChangePassword } from '../../settings/use-change-password';

export default function PasswordPage() {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const { change, saving, error } = useChangePassword();

  async function onSubmit() {
    const changed = await change(current, next);
    if (changed) {
      setCurrent('');
      setNext('');
    }
  }

  return (
    <main>
      <h1>Change password</h1>
      <label>
        Current password
        <input type="password" value={current} onChange={(event) => setCurrent(event.target.value)} />
      </label>
      <label>
        New password
        <input type="password" value={next} onChange={(event) => setNext(event.target.value)} />
      </label>
      <FieldError message={error} />
      <Button loading={saving} onClick={onSubmit}>
        Change password
      </Button>
    </main>
  );
}
