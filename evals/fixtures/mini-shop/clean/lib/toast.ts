type Toast = { kind: 'success' | 'error'; message: string };
const listeners = new Set<(toast: Toast) => void>();

export const toast = {
  success: (message: string) => listeners.forEach((listener) => listener({ kind: 'success', message })),
  error: (message: string) => listeners.forEach((listener) => listener({ kind: 'error', message })),
  subscribe(listener: (toast: Toast) => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
