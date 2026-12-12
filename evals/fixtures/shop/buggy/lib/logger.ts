type Level = 'debug' | 'info' | 'warn' | 'error';

const isDevelopment = process.env.NODE_ENV !== 'production';

export function log(level: Level, message: string, context: Record<string, unknown> = {}) {
  if (!isDevelopment && level === 'debug') return;
  const sink = level === 'error' ? console.error : console.log;
  sink(`[shop] ${message}`, context);
}
