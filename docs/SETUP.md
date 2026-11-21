# SETUP.md — NexusPlan Live Integrations Setup

This guide provides copy-paste instructions for transitioning NexusPlan from **Sandbox Mode** to **Live Integrations Mode** with Google Cloud (Sheets, Gmail, Places) and Groq LLM.

---

## 1. Sandbox Mode (Zero Setup, Default)
NexusPlan runs immediately in sandbox mode without any API keys:
```bash
# Terminal 1: Backend
cd api
.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000

# Terminal 2: Web Console
cd web
npm run dev
```
Open [http://localhost:3000/app](http://localhost:3000/app) to use the full Command Center.

---

## 2. Live Mode Prerequisites

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

### A. Groq Cloud (LLM Reasoning)
1. Sign up at [console.groq.com](https://console.groq.com).
2. Create an API key in **API Keys**.
3. In `.env`:
   ```env
   GROQ_API_KEY=gsk_your_key_here
   GROQ_MODEL_PRIORITY=openai/gpt-oss-120b,openai/gpt-oss-20b,qwen/qwen3.8-27b
   ```

---

### B. Google Cloud Project Setup
1. Open [Google Cloud Console](https://console.cloud.google.com).
2. Create a new project (e.g. `nexusplan-agents-2026`).
3. Enable the following 3 APIs under **APIs & Services → Library**:
   - **Google Sheets API**
   - **Gmail API**
   - **Places API (New)**

---

### C. Google Sheets Live Adapter
1. In Cloud Console, go to **APIs & Services → Credentials → Create Credentials → Service Account**.
2. Name it `nexusplan-sheets-agent` and click **Done**.
3. Click the newly created service account → **Keys** tab → **Add Key** → **Create new key** (JSON).
4. Save the downloaded file as `api/service_account.json` (or root `service_account.json`).
5. Create a new Google Sheet at [sheets.google.com](https://sheets.google.com).
6. Copy its Sheet ID from the URL (`https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit`).
7. **Important**: Click **Share** on the Google Sheet and paste the service account email (with Editor permissions).
8. In `.env`:
   ```env
   DATA_MODE=live
   GOOGLE_SERVICE_ACCOUNT_FILE=service_account.json
   SHEET_ID=your_sheet_id_here
   ```
9. Run the seed script to create all 5 tabs (`Event`, `RSVPs`, `Budget`, `Vendors`, `ActionLog`) with baseline seed data:
   ```bash
   python scripts/seed_sheet.py
   ```

---

### D. Gmail Live Compose & Send
1. In Cloud Console, go to **APIs & Services → OAuth consent screen**:
   - User Type: **External**
   - App name: `NexusPlan Agent`
   - Scopes: Add `https://www.googleapis.com/auth/gmail.compose`
   - Test users: Add your demo email addresses.
2. In **Credentials → Create Credentials → OAuth client ID**:
   - Application type: **Desktop app**
   - Name: `NexusPlan Desktop Client`
3. Download the OAuth credentials JSON and save it as `credentials.json` in the root.
4. Run the one-time desktop authorization script:
   ```bash
   python scripts/gmail_auth.py
   ```
   A browser window will open requesting consent. Once approved, `token.json` is generated.
5. In `.env`:
   ```env
   SEND_MODE=draft  # Set to "send" for real dispatch, or "draft" to create review drafts
   GMAIL_TOKEN_FILE=token.json
   ALLOWED_RECIPIENTS=organizer@example.org,vendor@example.org
   ```

---

### E. Google Places API (New)
1. In Cloud Console, go to **APIs & Services → Credentials → Create Credentials → API Key**.
2. Restrict the key to **Places API (New)**.
3. In `.env`:
   ```env
   PLACES_API_KEY=AIzaSy...your_key
   PLACES_MAX_CALLS=30
   ```

---

## 3. Verifying Live Setup
1. Run the headless proof script:
   ```bash
   python scripts/run_demo.py
   ```
   Expected output:
   ```text
   150 -> 105, ₹45,000 -> ₹31,500, saved ₹13,500, verified: true
   ```
2. Verify API health endpoint:
   ```bash
   curl http://localhost:8000/health
   ```
   Should report all integrations as `"live"`.
