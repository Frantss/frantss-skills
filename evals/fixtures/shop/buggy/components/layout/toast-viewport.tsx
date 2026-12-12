import { useEffect, useState } from 'react';
import { toast, type ToastMessage } from '~/lib/toast';

const DISMISS_AFTER_MS = 4000;

export function ToastViewport() {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const unsubscribe = toast.subscribe((message) => {
      setMessages((current) => [...current, message]);
      window.setTimeout(() => {
        setMessages((current) => current.filter((item) => item.id !== message.id));
      }, DISMISS_AFTER_MS);
    });

    return unsubscribe;
  }, []);

  if (messages.length === 0) return null;

  return (
    <div className="toast-viewport" aria-live="polite">
      {messages.map((message) => (
        <p key={message.id} className={`toast toast--${message.kind}`}>
          {message.message}
        </p>
      ))}
    </div>
  );
}
