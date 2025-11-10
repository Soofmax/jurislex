const SENTRY_DSN = import.meta.env.VITE_SENTRY_DSN;
const SENTRY_ENABLED = Boolean(SENTRY_DSN) && import.meta.env.PROD;

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

function formatMessage(level: LogLevel, message: string): string {
  const ts = new Date().toISOString();
  return `[${ts}] [${level.toUpperCase()}] ${message}`;
}

// Lightweight provider interface to allow pluggable monitoring
interface MonitoringProvider {
  init?: (dsn: string) => void;
  capture?: (message: string, error?: Error, context?: Record<string, unknown>) => void;
}

// Try to bind Sentry if available in global scope (no hard dependency)
const globalProvider: MonitoringProvider | null =
  typeof window !== 'undefined' && (window as any).Sentry
    ? {
        init: (dsn: string) => {
          try {
            (window as any).Sentry.init({ dsn, integrations: [] });
          } catch {
            // ignore init failures
          }
        },
        capture: (message: string, error?: Error, context?: Record<string, unknown>) => {
          try {
            (window as any).Sentry.captureException(error ?? new Error(message), {
              extra: { message, ...context },
            });
          } catch {
            // ignore capture failures
          }
        },
      }
    : null;

if (SENTRY_ENABLED && globalProvider?.init) {
  globalProvider.init(SENTRY_DSN as string);
}

class Logger {
  debug(message: string, data?: unknown): void {
    if (import.meta.env.PROD) return; // no debug logs in prod
    // dev-only
    // eslint-disable-next-line no-console
    console.debug(formatMessage('debug', message), data ?? '');
  }

  info(message: string, data?: unknown): void {
    if (import.meta.env.PROD) return; // no info logs in prod
    // eslint-disable-next-line no-console
    console.info(formatMessage('info', message), data ?? '');
  }

  warn(message: string, data?: unknown): void {
    // eslint-disable-next-line no-console
    console.warn(formatMessage('warn', message), data ?? '');
  }

  error(message: string, error?: Error, context?: Record<string, unknown>): void {
    if (import.meta.env.PROD) {
      if (SENTRY_ENABLED && globalProvider?.capture) {
        globalProvider.capture(message, error, context);
        return; // do not leak errors to console in prod when provider enabled
      }
      // fallback: minimal console without stack to avoid info disclosure
      // eslint-disable-next-line no-console
      console.error(formatMessage('error', message));
      return;
    }

    // dev: full error with stack
    // eslint-disable-next-line no-console
    console.error(formatMessage('error', message), error ?? '');
  }
}

export const logger = new Logger();