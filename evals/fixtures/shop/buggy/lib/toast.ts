export type ToastKind = 'success' | 'error' | 'info';

export type ToastMessage = {
  id: string;
  kind: ToastKind;
  message: string;
};

const listeners = new Set<(toast: ToastMessage) => void>();
let counter = 0;

function emit(kind: ToastKind, message: string) {
  counter += 1;
  const toast: ToastMessage = { id: `toast-${counter}`, kind, message };
  for (const listener of listeners) listener(toast);
}

export const toast = {
  success: (message: string) => emit('success', message),
  error: (message: string) => emit('error', message),
  info: (message: string) => emit('info', message),
  subscribe(listener: (toast: ToastMessage) => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
