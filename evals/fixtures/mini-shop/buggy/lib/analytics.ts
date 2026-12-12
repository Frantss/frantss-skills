declare global {
  interface Window {
    analytics?: { track: (event: string, props: Record<string, unknown>) => void };
  }
}

export function track(event: string, props: Record<string, unknown> = {}) {
  try {
    window.analytics?.track(event, props);
  } catch {
    // Analytics must never break a user flow.
  }
}
