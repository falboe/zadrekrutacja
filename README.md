# Project Setup & Environment Management

This project uses **Docker Compose** to manage multiple environments:

* **DEV** – Development environment
* **STAGING** – Testing / Pre-production environment
* **PROD** – Production environment

The stack is based on **Next.js + Payload CMS + PostgreSQL**, all running inside Docker containers.

---

# Requirements

* Docker
* Docker Compose
* Make

---

# Environment Configuration

## DEV (Default)

* `docker-compose.yml`
* `.env.local`

Base command:

```bash
docker compose --env-file .env.local
```

---

## STAGING

* `docker-compose.staging.yml`
* `.env.staging`

Base command:

```bash
docker compose -f docker-compose.staging.yml --env-file .env.staging
```

---

## PROD

* `docker-compose.prod.yml`
* `.env.prod`

Base command:

```bash
docker compose -f docker-compose.prod.yml --env-file .env.prod
```

---

# DEV COMMANDS (Default)

Run commands using:

```bash
make <command>
```

## Container Management

```bash
make up            # Start all services in detached mode (with build)
make down          # Stop and remove containers
make purge         # Stop and remove containers + volumes (deletes data!)
make stop          # Stop services without removing them
make restart       # Restart all services
make logs          # Show logs for all services
make logs-payload  # Show logs for the payload service
make logs-<name>   # Show logs for a specific service
make shell-payload # Open shell inside payload container (/bin/sh)
```

---

## Node / pnpm / Payload Commands

All commands are executed **inside the `payload` container**.

```bash
make install            # Run pnpm install
make build              # Build Next.js application
make generate-types     # Generate Payload TypeScript types
make generate-importmap # Generate Payload importmap
make lint               # Run ESLint
make lint-fix           # Run ESLint with auto-fix
make format             # Format code using Prettier
```

---

## Testing

```bash
make test       # Run all tests (Integration + E2E)
make test-int   # Run integration tests (Vitest)
make test-e2e   # Run E2E tests (Playwright)
```

---

## Database (PostgreSQL)

Connect to the PostgreSQL container:

```bash
make psql
```

Database credentials (username, password, database name) are automatically read from `.env.local`.

---

# STAGING COMMANDS

```bash
make staging-up
make staging-down
make staging-purge
make staging-stop
make staging-restart
make staging-logs
make staging-shell-payload
make staging-psql
```

This environment uses:

* `docker-compose.staging.yml`
* `.env.staging`

---

# PROD COMMANDS

```bash
make prod-up
make prod-down
make prod-logs
make prod-shell-payload
make prod-psql
```

This environment uses:

* `docker-compose.prod.yml`
* `.env.prod`

---

# Data Cleanup

To completely remove containers and volumes:

```bash
make purge            # DEV
make staging-purge    # STAGING
```

⚠️ Warning: This operation permanently deletes database data and volumes.

---

# Help

To display all available commands:

```bash
make help
```

---

# Default Behavior

Running:

```bash
make
```

Will display the help menu by default.
