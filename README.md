# Developer Card / Portfolio

Minimalist dark-theme developer portfolio built with zero-dependency Node.js (Alpine) and ready for Docker deployment.

## Endpoints

- `GET /` — Developer Card page
- `GET /health` — Health check (`200 OK`, `{"status":"ok"}`)
- `GET /api/info` — Runtime telemetry (`hostname`, `uptime`, `envLabel`, `nodeVersion`, `timestamp`)

## Run Locally

```bash
cp .env.example .env
npm start
# http://localhost:8080
```

## Run with Docker

```bash
docker build -t test-landing .
docker run --rm -p 8080:8080 --env-file .env.example test-landing
```

Or pass `APP_ENV_LABEL` directly:

```bash
docker run --rm -p 8080:8080 -e APP_ENV_LABEL="Production VM" test-landing
```
