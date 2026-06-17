# Carvia monorepo

Monorepo (pnpm + Turborepo) with:

- `apps/api` — NestJS backend
- `apps/web` — Next.js frontend

## Running locally (dev)

### Requirements

- Node.js **>= 18**
- `pnpm` (repo uses `packageManager`)
- Docker (for Postgres + Mailpit)

### Quickstart

1) Install dependencies (inside carvia-mono directory):

```sh
pnpm install
```

2) Configure environment files (required before starting the apps):

- `apps/web/.env` (create it from `apps/web/local.env`)

```sh
cp apps/web/local.env apps/web/.env
```

- `apps/api/.env` (create it from `apps/api/local.env`)

```sh
cp apps/api/local.env apps/api/.env
```

Then review/update values in `apps/api/.env` (especially secrets and email settings). Example shape:

```sh
PORT=3001

JWT_SECRET=change-me
JWT_RESET_SECRET=change-me-too

DB_HOST=localhost
DB_PORT=5433
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=carvia_db

EMAIL_DEV_MODE=true
RESET_PASSWORD_URL=http://localhost:3000/forgot-password

# If you want real SMTP, set EMAIL_DEV_MODE=false and fill the fields below:
# EMAIL_HOST=smtp.gmail.com
# EMAIL_PORT=587
# EMAIL_SECURE=false
# EMAIL_USER=you@example.com
# EMAIL_PASS=app-password
```

3) Start services (Postgres + Mailpit):

```sh
pnpm -C apps/api dev:db
```

4) Start everything (web + api):

```sh
pnpm dev
```

### Local URLs (dev)

- **Web**: `http://localhost:3000`
- **API**: `http://localhost:3001`
- **Swagger**: `http://localhost:3001/api`
- **Postgres**: `localhost:5433` (container maps `5433 -> 5432`)
- **Mailpit UI**: `http://localhost:8025` (SMTP: `localhost:1025`)

## Running a single app

- Backend only:

```sh
pnpm -C apps/api dev
```

- Frontend only:

```sh
pnpm -C apps/web dev
```

## Build / start (prod)

```sh
pnpm build
```

Then:

```sh
pnpm -C apps/api start:prod
pnpm -C apps/web start
```

## Troubleshooting

- **Can't connect to DB**: make sure `apps/api/docker-compose.yml` is running and port `5433` is not in use.
- **CORS / cookies**: in dev, backend allows origin `http://localhost:3000` and uses `credentials: true`.
- **Missing `.env` in web**: `apps/web` requires `NEXT_PUBLIC_API_URL` (without it, it won't start).
