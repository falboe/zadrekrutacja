DEV_FILE = docker-compose.yml
DEV_ENV = .env.local
CMD_DEV = docker compose --env-file $(DEV_ENV)

STAGING_FILE = docker-compose.staging.yml
STAGING_ENV = .env.staging
CMD_STAGING = docker compose -f $(STAGING_FILE) --env-file $(STAGING_ENV)

PROD_FILE = docker-compose.prod.yml
PROD_ENV = .env.prod
CMD_PROD = docker compose -f $(PROD_FILE) --env-file $(PROD_ENV)

# Default command
all: help

# ==============================================================================
# DEV COMMANDS
# ==============================================================================

up:
	@echo "DEV: Starting all services in detached mode..."
	$(CMD_DEV) up -d --build

down:
	@echo "DEV: Stopping and removing all services..."
	$(CMD_DEV) down

purge:
	@echo "DEV: Stopping services and deleting all data (volumes)..."
	$(CMD_DEV) down -v

stop:
	@echo "DEV: Stopping services..."
	$(CMD_DEV) stop

restart:
	@echo "DEV: Restarting all services..."
	$(CMD_DEV) restart

logs:
	@echo "DEV: Tailing logs for all services..."
	$(CMD_DEV) logs -f

logs-payload:
	@echo "DEV: Tailing logs for payload app..."
	$(CMD_DEV) logs payload -f

logs-%:
	@echo "DEV: Tailing logs for $*..."
	$(CMD_DEV) logs -f $*

shell-payload:
	@echo "DEV: Opening shell in payload container..."
	$(CMD_DEV) exec payload /bin/sh

# --- Node / pnpm / Payload commands ---

install:
	@echo "DEV: Running pnpm install..."
	$(CMD_DEV) exec payload pnpm install

build:
	@echo "DEV: Building Next.js app..."
	$(CMD_DEV) exec payload pnpm run build

generate-types:
	@echo "DEV: Generating Payload types..."
	$(CMD_DEV) exec payload pnpm run generate:types

generate-importmap:
	@echo "DEV: Generating Payload importmap..."
	$(CMD_DEV) exec payload pnpm run generate:importmap

lint:
	@echo "DEV: Running linter..."
	$(CMD_DEV) exec payload pnpm run lint

lint-fix:
	@echo "DEV: Running linter with auto-fix..."
	$(CMD_DEV) exec payload pnpm run lint:fix

format:
	@echo "DEV: Formatting code with Prettier..."
	$(CMD_DEV) exec payload pnpm run format

# --- Testing ---

test:
	@echo "DEV: Running ALL tests (Integration + E2E)..."
	$(CMD_DEV) exec payload pnpm run test

test-int:
	@echo "DEV: Running INTEGRATION tests (Vitest)..."
	$(CMD_DEV) exec payload pnpm run test:int

test-e2e:
	@echo "DEV: Running E2E tests (Playwright)..."
	$(CMD_DEV) exec payload pnpm run test:e2e

# --- Database ---

psql:
	@echo "DEV: Connecting to PostgreSQL container..."
	$(CMD_DEV) exec -e PGPASSWORD=$$(grep DB_PASSWORD $(DEV_ENV) | cut -d '=' -f2) \
	    psql psql -U $$(grep DB_USERNAME $(DEV_ENV) | cut -d '=' -f2) \
		-d $$(grep DB_DATABASE $(DEV_ENV) | cut -d '=' -f2)

# ==============================================================================
# STAGING COMMANDS
# ==============================================================================

staging-up:
	@echo "STAGING: Starting all services in detached mode..."
	$(CMD_STAGING) up -d --build

staging-down:
	@echo "STAGING: Stopping and removing all services..."
	$(CMD_STAGING) down

staging-purge:
	@echo "STAGING: Stopping services and deleting all data..."
	$(CMD_STAGING) down -v

staging-stop:
	@echo "STAGING: Stopping services..."
	$(CMD_STAGING) stop

staging-restart:
	@echo "STAGING: Restarting all services..."
	$(CMD_STAGING) restart

staging-logs:
	@echo "STAGING: Tailing logs for all services..."
	$(CMD_STAGING) logs -f

staging-shell-payload:
	$(CMD_STAGING) exec payload /bin/sh

staging-psql:
	@echo "STAGING: Connecting to PostgreSQL container..."
	$(CMD_STAGING) exec -e PGPASSWORD=$$(grep DB_PASSWORD $(STAGING_ENV) | cut -d '=' -f2) \
	    psql psql -U $$(grep DB_USERNAME $(STAGING_ENV) | cut -d '=' -f2) \
		-d $$(grep DB_DATABASE $(STAGING_ENV) | cut -d '=' -f2)

# ==============================================================================
# PROD COMMANDS
# ==============================================================================

prod-up:
	@echo "PROD: Starting all services in detached mode..."
	$(CMD_PROD) up -d --build

prod-down:
	@echo "PROD: Stopping and removing all services..."
	$(CMD_PROD) down

prod-logs:
	@echo "PROD: Tailing logs for all services..."
	$(CMD_PROD) logs -f

prod-shell-payload:
	$(CMD_PROD) exec payload /bin/sh

prod-psql:
	@echo "PROD: Connecting to PostgreSQL container..."
	$(CMD_PROD) exec -e PGPASSWORD=$$(grep DB_PASSWORD $(PROD_ENV) | cut -d '=' -f2) \
	    psql psql -U $$(grep DB_USERNAME $(PROD_ENV) | cut -d '=' -f2) \
		-d $$(grep DB_DATABASE $(PROD_ENV) | cut -d '=' -f2)

# ==============================================================================
# HELP
# ==============================================================================

help:
	@echo "Available commands:"
	@echo "  DEV COMMANDS (Default):"
	@echo "  up                  - Start all services in the background"
	@echo "  down                - Stop and remove all services"
	@echo "  purge               - Stop and remove all services with data (volumes)"
	@echo "  stop                - Stop services without removing them"
	@echo "  restart             - Restart all services"
	@echo "  logs                - Show logs for all services"
	@echo "  logs-payload        - Show logs for the Payload/Next.js service"
	@echo "  shell-payload       - Access the Payload container's shell"
	@echo "  install             - Run 'pnpm install' inside container"
	@echo "  build               - Run 'pnpm build' inside container"
	@echo "  generate-types      - Generate Payload CMS TypeScript types"
	@echo "  generate-importmap  - Generate Payload CMS importmap"
	@echo "  lint                - Run ESLint"
	@echo "  lint-fix            - Run ESLint with auto-fix"
	@echo "  format              - Run Prettier formatting"
	@echo "  test                - Run all tests (Integration + E2E)"
	@echo "  test-int            - Run integration tests (Vitest)"
	@echo "  test-e2e            - Run E2E tests (Playwright)"
	@echo "  psql                - Connect to the PostgreSQL database"
	@echo ""
	@echo "  STAGING COMMANDS:"
	@echo "  staging-up          - Start all services in the background"
	@echo "  staging-down        - Stop and remove all services"
	@echo "  staging-purge       - Stop and remove all services with data"
	@echo "  staging-stop        - Stop services without removing them"
	@echo "  staging-restart     - Restart all services"
	@echo "  staging-logs        - Show logs for all services"
	@echo "  staging-shell-payload - Access the Payload container's shell"
	@echo "  staging-psql        - Connect to the PostgreSQL database"
	@echo ""
	@echo "  PROD COMMANDS:"
	@echo "  prod-up             - Start production"
	@echo "  prod-down           - Stop production"
	@echo "  prod-logs           - Show production logs"
	@echo "  prod-shell-payload  - Access the Payload container's shell"
	@echo "  prod-psql           - Connect to the PostgreSQL database"

.PHONY: all up down stop restart logs logs-% shell-payload install build generate-types generate-importmap \
	lint lint-fix format test test-int test-e2e psql help purge \
	staging-up staging-down staging-purge staging-stop staging-restart staging-logs staging-shell-payload staging-psql \
	prod-up prod-down prod-logs prod-shell-payload prod-psql
