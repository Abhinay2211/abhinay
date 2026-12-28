# Local development (Abhinay)

GitHub ([Abhinay2211/abhinay](https://github.com/Abhinay2211/abhinay)) is the source of truth. Use **Codebase** and a local clone together: mirror for browse/agents, clone for edits and pushes.

## Cursor Codebase

1. In Cursor, open the **Codebase** tab and connect GitHub if needed.
2. Mirror or sync **Abhinay2211/abhinay** so agents see the same history as GitHub.
3. Pushes and PRs still go through GitHub; Codebase stays in sync with the remote.

## Clone on Windows (ReactApps)

On your machine, in PowerShell:

```powershell
cd "$env:USERPROFILE\OneDrive - BizBites Technologies Private Limited\NodeApps\ReactApps"
git clone -b cursor/iot-phase4-technical-controls-2a69 https://github.com/Abhinay2211/abhinay.git device-data
cd device-data\web
npm install
```

Create `web/.env.local` (do not commit secrets):

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DeviceData
DEVICE_API_SECRET=your-local-secret
```

- **DATABASE_URL** — Postgres database **DeviceData** (run `migrations/` in order, or let the app apply them when configured).
- **DEVICE_API_SECRET** — optional; required only to exercise `POST /api/device/readings` locally (see [README.md](./README.md)).

## Run

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without `DATABASE_URL`, dev uses PGlite in `.pglite/` (see [README.md](./README.md)).

## Update GitHub

From the repo root:

```powershell
git add -A
git commit -m "Describe your change"
git push
```

Open or update a pull request on GitHub.

## Schema

Table definitions for Phases 1–4: [SCHEMA.md](./SCHEMA.md).

## Stacked pull requests

If merging in order (bottom of stack first): [#1](https://github.com/Abhinay2211/abhinay/pull/1) → [#2](https://github.com/Abhinay2211/abhinay/pull/2) → [#4](https://github.com/Abhinay2211/abhinay/pull/4) → [#5](https://github.com/Abhinay2211/abhinay/pull/5). To work on the full app before merge, use branch `cursor/iot-phase4-technical-controls-2a69` as above.