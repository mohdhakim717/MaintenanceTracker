# Torque Threads — Vehicle Maintenance Tracker PWA

A clean, offline-first **Progressive Web App (PWA)** for tracking mileage-based vehicle maintenance, inspired by the **Threads** app UX/UI, with **Google Sheets** as the database.

## Security Model (Safe for Public GitHub Pages)

- **Zero secrets in this repository:** No Spreadsheet IDs, Drive folder links, Apps Script URLs, tokens, or personal vehicle records are committed to source code.
- **Script Properties on Google Apps Script:** `SPREADSHEET_ID` and a secret `API_TOKEN` live only inside your private Apps Script **Project Settings → Script properties**.
- **Token-gated POST API:** Every read and write request must send the matching `API_TOKEN` inside the `POST` JSON body (never in URL query strings). Unauthenticated `GET` requests return `Unauthorized` with no data.
- **Device-local credentials:** Your Web App URL, `API_TOKEN`, and optional Sheet/Drive shortcut links are entered once inside the app's **Settings** tab and stored only in your browser's `localStorage`.

### Database Tabs (Google Sheets)
1. `Vehicles` — Vehicle nicknames, plate numbers, types, and latest odometer readings.
2. `MaintenanceLogs` — Chronological service history, costs, workshops, notes, and next due mileage.
3. `MaintenanceRules` — Mileage-based service intervals (e.g. every 5,000 km) and warning thresholds.
4. `MileageLogs` — Odometer check-in history.
5. `Settings` — App defaults (`currency`, `distance_unit`, `default_warning_km`).

## Connecting Live Two-Way Google Sheets Sync

1. Open your private Google Sheet database and go to **Extensions → Apps Script**.
2. Replace the code with [`apps-script/Code.gs`](./apps-script/Code.gs) and save.
3. Go to **Project Settings (gear icon) → Script properties → Add script property**:
   - `SPREADSHEET_ID` — the ID between `/d/` and `/edit` in your Google Sheet URL.
   - `API_TOKEN` — a strong random passcode (32+ characters recommended).
4. Click **Deploy → New deployment → Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Copy the deployed `/exec` URL.
6. Open the app → **Settings → Secured Google Sheets Sync**:
   - Paste your `/exec` URL and matching `API_TOKEN`.
   - Tap **Save & Connect** → **Pull from Sheets**.
