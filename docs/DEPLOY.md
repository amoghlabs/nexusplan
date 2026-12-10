# Deploying NexusPlan

NexusPlan deploys cleanly as a split stack (**Vercel** for `web/` + **Render or Railway** for `api/`) or locally via **Docker Compose**.

> **Important Public Safety Default:** Public deployments run in **sandbox mode** (`DATA_MODE=sandbox`, `SEND_MODE=draft`, `ENABLE_LIVE_GMAIL=false`). No credentials are required, and Gmail sending stays disabled unless both `SEND_MODE=send` and `ENABLE_LIVE_GMAIL=true` are set alongside valid OAuth tokens.

The complete demo needs **no API keys or paid services**. Groq, Google Sheets, Gmail, and Places are optional live integrations. With their keys omitted, the app uses the deterministic rules engine, local sample data, captured email drafts, and sample venue results.

---

## 1. Deploy Backend (`api/`) to Render (Recommended Free Tier)

1. Push this repository to GitHub/GitLab.
2. In Render, click **New → Blueprint** and select this repo — [`render.yaml`](../render.yaml) configures the `nexusplan-api` Docker service using [`api/Dockerfile`](../api/Dockerfile) and health check `/health`.
3. In Render **Environment Variables**:
   - `DATA_MODE=sandbox`
   - `SEND_MODE=draft`
   - `ENABLE_LIVE_GMAIL=false`
4. Verify deployment health at `https://<your-render-service>.onrender.com/health`.

### Railway Alternative
1. Create a new Railway service pointing to root directory `api/`.
2. Railway automatically detects [`api/Dockerfile`](../api/Dockerfile), exposing `$PORT` and running `uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}`.
3. Set `DATA_MODE=sandbox`, `SEND_MODE=draft`, and `ENABLE_LIVE_GMAIL=false`; no credentials are required (see [`api/.env.example`](../api/.env.example)).

---

## 2. Deploy Frontend (`web/`) to Vercel

1. In Vercel, click **Add New → Project** and import the repository.
2. Set **Root Directory** to `web`. Vercel uses [`web/vercel.json`](../web/vercel.json) (`npm ci` and `npm run build`).
3. Add Environment Variables (see [`web/.env.example`](../web/.env.example)):
   - `NEXT_PUBLIC_API_URL=https://<your-render-service>.onrender.com`
   - `NEXT_PUBLIC_APP_URL=https://<your-project>.vercel.app`
   Requests from the browser use same-origin `/api/*` URLs. Next.js rewrites them to `NEXT_PUBLIC_API_URL`; set the variable before the build and redeploy whenever the API host changes.
4. Deploy and open:
   - `/` (landing page)
   - `/app` (Command Center; automatically falls back to `recorded-run.json` if the backend is sleeping or offline)
   - `/audit` (client-side SHA-256 chain verifier)

---

## 3. Run Locally with Docker Compose

From the repository root:

```bash
docker compose up --build
```

- Web runs on port `3000`
- API runs on port `8000` (`/health` healthcheck active)

---

## 4. Enable Live Google Integrations (Local Stage Demo Only)

To switch from sandbox to live Google Sheets + Gmail + Places locally, follow [`docs/SETUP.md`](SETUP.md) and set `DATA_MODE=live`, `SEND_MODE=send`, `ENABLE_LIVE_GMAIL=true` in your gitignored `.env` file.
