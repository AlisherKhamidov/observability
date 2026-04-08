import pino from "pino";
import { trace, context } from "@opentelemetry/api";

// Inject OTel trace/span IDs into every log line so Grafana can correlate
// logs → traces without any manual work.
const formatters = {
  log(obj: Record<string, unknown>) {
    const span = trace.getActiveSpan();
    if (!span) return obj;

    const ctx = span.spanContext();
    return {
      ...obj,
      traceId: ctx.traceId,
      spanId: ctx.spanId,
    };
  },
};

const isDev = process.env.NODE_ENV !== "production";

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  formatters,
  transport: isDev
    ? {
        target: "pino-pretty",
        options: { colorize: true },
      }
    : undefined,
});
