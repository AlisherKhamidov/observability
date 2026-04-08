# Observability Template (Express + OpenTelemetry + Grafana)

A super simple starter template for adding **observability** to an Express app.

Includes:

* Logs (Pino)
* Traces (OpenTelemetry + Jaeger)
* Metrics (Prometheus)
* Dashboards (Grafana)

---

## Stack

* **Express** — web server
* **Pino** — logging
* **OpenTelemetry** — tracing
* **Jaeger** — trace storage & UI
* **Prometheus** — metrics
* **Grafana** — dashboards

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

---

### 2. Run everything with Docker

```bash
docker compose up --build
```

---

## Services

| Service    | URL                    |
| ---------- | ---------------------- |
| App        | http://localhost:3000  |
| Grafana    | http://localhost:3001  |
| Prometheus | http://localhost:9090  |
| Jaeger UI  | http://localhost:16686 |

---

## 🔍 What you get

### Logs

* Structured JSON logs via Pino
* Pretty logs in development
* Trace IDs injected automatically

### Traces

* Automatic instrumentation
* Requests traced end-to-end
* Visible in Jaeger UI

### Metrics

* Prometheus scraping
* Basic app metrics

### Dashboards

* Preconfigured Grafana setup
* Ready to visualize metrics & traces

---

## How it works

1. Your app sends:

   * logs → stdout
   * traces → OpenTelemetry Collector

2. Collector routes traces → Jaeger

3. Prometheus scrapes metrics from the app

4. Grafana visualizes everything

---

## 📁 Project Structure (simplified)

```
.
├── app/
├── dist/
├── docker-compose.yml
├── otel-collector.yaml
├── prometheus.yaml
└── grafana/
```

---

## ⚙️ Environment Variables

```
# ── App ───────────────────────────────────────────────────────────
NODE_ENV=development
PORT=3000
LOG_LEVEL=info
SERVICE_NAME=my-express-app
SERVICE_VERSION=1.0.0

# ── OpenTelemetry ─────────────────────────────────────────────────
OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318/v1/traces

# ── Production (e.g. Grafana Cloud / Honeycomb / Datadog) ─────────
# OTEL_EXPORTER_OTLP_ENDPOINT=https://otlp-gateway-prod.grafana.net/otlp/v1/traces
# OTEL_EXPORTER_OTLP_HEADERS=Authorization=Basic <base64-token>
```

---

## Development Tips

* Use `NODE_ENV=development` for pretty logs
* Rebuild containers after dependency changes:

  ```bash
  docker compose build --no-cache
  ```
* Check logs:

  ```bash
  docker compose logs -f app
  ```

---

## Goal

This template is designed to be:

* minimal
* easy to understand
* ready to extend

Perfect for learning observability or bootstrapping a new backend.

---


## License

MIT
