import type { Request, Response, NextFunction, RequestHandler } from 'express';
import pinoHttp from 'pino-http';
import { logger } from './logger';
import {
  httpRequestDuration,
  httpRequestTotal,
  activeConnections,
} from './metrics';

// ── Structured HTTP request logger ────────────────────────────────────────────
export const requestLogger = pinoHttp({
  logger,
  // Don't log the /metrics scrape endpoint — it's too noisy
  autoLogging: {
    ignore: (req) => req.url === '/metrics' || req.url === '/health',
  },
  customLogLevel(_req, res) {
    if (res.statusCode >= 500) return 'error';
    if (res.statusCode >= 400) return 'warn';
    return 'info';
  },
});

// ── Prometheus metrics middleware ─────────────────────────────────────────────
export const metricsMiddleware: RequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // Skip tracking the metrics scrape endpoint itself
  if (req.path === '/metrics') return next();

  activeConnections.inc();
  const end = httpRequestDuration.startTimer();

  res.on('finish', () => {
    // req.route?.path gives the parameterised route (/users/:id),
    // falling back to the raw path if no route matched (e.g. 404s)
    const route = req.route?.path ?? req.path;

    const labels = {
      method: req.method,
      route,
      status_code: String(res.statusCode),
    };

    end(labels);
    httpRequestTotal.inc(labels);
    activeConnections.dec();
  });

  next();
};

// ── Health check ──────────────────────────────────────────────────────────────
export const healthHandler: RequestHandler = (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
};
