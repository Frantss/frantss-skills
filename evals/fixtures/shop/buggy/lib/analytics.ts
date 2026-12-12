type AnalyticsWindow = Window & {
  analytics?: { track: (event: string, properties?: Record<string, unknown>) => void };
};

export function track(event: string, properties: Record<string, unknown> = {}) {
  const target = typeof window === 'undefined' ? undefined : (window as AnalyticsWindow).analytics;
  try {
    target?.track(event, properties);
  } catch {
    // Tracking failures must not interrupt a purchase.
  }
}
