// !! tracing.ts MUST be required before anything else so OTel can patch
// Node's built-in modules before they're imported by other code.
// In your package.json start script use:  node -r ./dist/tracing.js ./dist/app.js
// import '../../files/tracing';

import express from 'express';
import { register } from './metrics';

import { logger } from './logger';
import { healthHandler, metricsMiddleware, requestLogger } from './middleware';

const app = express();
const PORT = Number(process.env.PORT ?? 3000);

// ── Middleware ─────────────────────────────────────────────────────────────────
app.use(express.json());
app.use(requestLogger);       // structured JSON logs for every request
app.use(metricsMiddleware);   // Prometheus histogram + counter

// ── Observability endpoints ───────────────────────────────────────────────────
app.get('/health', healthHandler);

app.get('/metrics', async (_req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

// ── Your application routes go here ──────────────────────────────────────────
app.get('/', (_req, res) => {
  res.json({ message: 'Hello world' });
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  logger.info({ port: PORT }, 'Server started');
});

export default app;
