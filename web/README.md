# DeviceData

In-house IoT device management. Phase 1 covers customers, sites, products, devices, and incidents. Phase 2 adds maintenance, site visits, complaints, tasks, warranty, AMC, and service reminders. Phase 3 adds the price list, quotations, purchase references, inventory, spare parts, device components, and costs. Phase 4 adds firmware releases and deployments, configuration history, device readings, monitoring alerts, and a device reporting route.

## Run locally

```bash
cd web
npm install
env -u DATABASE_URL npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Local data is stored in `.pglite/` through PGlite. Restart the dev server after adding a migration. Delete `.pglite/` after editing an existing migration.

A device reports a reading with `POST /api/device/readings`. Send `Authorization: Bearer` plus the value of `DEVICE_API_SECRET`, or the same value in `x-device-api-secret`. The JSON body needs `serial_number`, `metric`, and `value`. `recorded_at` is optional. The secret stays in the environment and is not stored in the app. If `DEVICE_API_SECRET` is unset, the route returns 503.

## Production build

```bash
cd web
env -u DATABASE_URL npm run build
```

When `DATABASE_URL` is set, `npm run build` applies SQL files in `migrations/`.

## Schema

Phase 1 through Phase 4 tables are in [SCHEMA.md](./SCHEMA.md).
