import client from 'prom-client';

// ── Registry ──────────────────────────────────────────────────────────────────
export const register = new client.Registry();

// Collect default Node.js metrics: memory, CPU, event loop lag, GC, etc.
client.collectDefaultMetrics({ register, prefix: 'node_' });

// ── HTTP request duration histogram ──────────────────────────────────────────
export const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'] as const,
  buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5],
  registers: [register],
});

// ── HTTP request counter ──────────────────────────────────────────────────────
export const httpRequestTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code'] as const,
  registers: [register],
});

// ── Active connections gauge ──────────────────────────────────────────────────
export const activeConnections = new client.Gauge({
  name: 'http_active_connections',
  help: 'Number of active HTTP connections',
  registers: [register],
});

// ── Example: business metric — active users ───────────────────────────────────
export const activeUsers = new client.Gauge({
  name: 'app_active_users_total',
  help: 'Number of currently active users (example business metric)',
  registers: [register],
});
