# NexusPlan Setup Guide

This guide covers setting up both `SANDBOX` (offline, default) and `LIVE` modes for NexusPlan.

---

## 1. Sandbox Mode (Zero external dependencies)
1. Clone the repository and navigate to `nexusplan/`.
2. Follow backend setup in `api/`:
   ```bash
   cd api
   python -m venv .venv
   .venv\Scripts\activate   # Windows PowerShell: .venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   uvicorn app.main:app --reload --port 8000
   ```
3. Follow frontend setup in `web/`:
   ```bash
   cd web
   npm install
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) for the landing page or [http://localhost:3000/app](http://localhost:3000/app) for the Command Center.

---

## 2. Live Integrations Mode (Google Cloud + Groq)
*(Phase P5 will wire live credentials; placeholder steps below)*

### A. Groq API
1. Get an API key from [console.groq.com](https://console.groq.com).
2. Set `GROQ_API_KEY=your_key` in `.env`.

### B. Google Cloud (Sheets, Gmail, Places)
1. Create a Google Cloud Project: `nexusplan-prod`.
2. Enable APIs:
   - Google Sheets API
   - Gmail API
   - Places API (New)
3. Create Service Account for Sheets:
   - Download key as `service_account.json`.
   - Share Google Sheet with service account email.
4. Setup Gmail OAuth client:
   - Download client config.
   - Run `python scripts/gmail_auth.py` to generate `token.json`.
5. Run Sheet Seed Script:
   - `python scripts/seed_sheet.py`

