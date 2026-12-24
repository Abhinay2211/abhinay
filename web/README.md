# DeviceData

In-house IoT device management. Phase 1 covers customers, sites, products, devices, and incidents. Phase 2 adds maintenance, site visits, complaints, tasks, warranty, AMC, and service reminders. Phase 3 adds the price list, quotations, purchase references, inventory, spare parts, device components, and costs.

## Run locally

```bash
cd web
npm install
env -u DATABASE_URL npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Local data is stored in `.pglite/` through PGlite. Restart the dev server after adding a migration. Delete `.pglite/` after editing an existing migration.

## Production build

```bash
cd web
env -u DATABASE_URL npm run build
```

When `DATABASE_URL` is set, `npm run build` applies SQL files in `migrations/`.

## Schema

Phase 1, Phase 2, and Phase 3 tables, plus later-phase drafts, are in [SCHEMA.md](./SCHEMA.md).
