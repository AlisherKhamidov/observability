import { NodeSDK } from "@opentelemetry/sdk-node";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { Resource } from "@opentelemetry/resources";
import { SemanticResourceAttributes } from "@opentelemetry/semantic-conventions";

const traceExporter = new OTLPTraceExporter({
  // Collector receives on 4318 (HTTP) — change to your collector URL in prod
  url:
    process.env.OTEL_EXPORTER_OTLP_ENDPOINT ??
    "http://localhost:4318/v1/traces",
});

const sdk = new NodeSDK({
  resource: new Resource({
    [SemanticResourceAttributes.SERVICE_NAME]:
      process.env.SERVICE_NAME ?? "my-express-app",
    [SemanticResourceAttributes.SERVICE_VERSION]:
      process.env.SERVICE_VERSION ?? "1.0.0",
  }),
  traceExporter,
  instrumentations: [
    getNodeAutoInstrumentations({
      // Instruments Express routes, HTTP client calls, and common DB drivers automatically
      "@opentelemetry/instrumentation-fs": { enabled: false }, // too noisy, disable fs spans
    }),
  ],
});

sdk.start();

process.on("SIGTERM", () => {
  sdk.shutdown().finally(() => process.exit(0));
});
