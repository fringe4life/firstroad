# firstroad-db

Prisma 8 data package (`@prisma/orm-postgres`). CLI is the unified `prisma-cli` (`@prisma/cli`).

## First run

1. `bun run db:init` — applies your contract to the database (creates tables, signs the marker).
2. Or against an existing DB: `bun run db:sign` after a storage-hash change, then `bun run db:verify`.

## Available scripts

### Database and migrations

- `bun run contract:emit` — emit contract artifacts after contract changes
- `bun run db:init` — initialize database state
- `bun run db:push` / `db:push:local` — `db update` against `.env` / `.env.local`
- `bun run db:migrate` / `db:migrate:local` — `migration plan`
- `bun run db:deploy` — `db migrate` (apply)
- `bun run db:sign` / `db:sign:local` — resign marker after storage-hash changes
- `bun run db:verify` / `db:verify:local` — verify marker matches contract
- `bun run db:seed` / `db:seed:local` — seed sample data

## Prisma 8 layout

- `src/prisma/contract.prisma` — live data contract (`// use prisma-8`)
- `src/prisma/contract.json` / `contract.d.ts` — emitted artefacts
- `src/prisma/db.ts` — runtime (`db` / `orm` / `pool`)
- `prisma.config.ts` — `definePrismaConfig({ orm: … })`
- `migrations/app/` — Prisma 8 migration graph + `refs/db.json`

For provider-specific Prisma 8 reference docs, see `prisma-8.md`. Skills live in `.agents/skills/prisma-8` (sync with `bunx prisma-cli skills sync --yes` from this package).

Node-based Prisma 8 projects expect Node.js 24 LTS or newer.
