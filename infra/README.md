# Local infrastructure

## PostgreSQL

The Compose project runs one local PostgreSQL 17 service using the official
`postgres:17.12-bookworm` image. PostgreSQL listens on the host loopback address
only. Database files are stored in the named `reading-app_postgres_data`
volume.

### Configure and start

From PowerShell, enter this directory and create the local environment file:

```powershell
Set-Location infra
Copy-Item .env.example .env
notepad .env
```

Set `POSTGRES_PASSWORD` in `.env` to a non-empty password for local development.
The example leaves it blank intentionally, and Compose refuses to start until
it is filled in. `.env` is ignored by Git; do not commit it.

Start PostgreSQL:

```powershell
docker compose up -d
```

The default host port is `5432`. Set `POSTGRES_PORT` in `.env` to another free
port, such as `5433`, if port 5432 is already in use. The database and user are
both named `reading_app`.

### Status, logs, and connectivity

```powershell
docker compose ps
docker compose logs -f db
docker compose exec -T db pg_isready -U reading_app -d reading_app
docker compose exec -T db psql -U reading_app -d reading_app -c "SELECT current_database(), current_user;"
```

The service healthcheck also runs `pg_isready` and reports `healthy` after the
database accepts connections.

### Stop and start again

```powershell
docker compose stop
docker compose start
```

To stop and remove the container while retaining the database volume:

```powershell
docker compose down
```

Do not use `docker compose down -v` for routine shutdown. The `-v` option
removes the named database volume and permanently deletes its data.

### Verify data persistence across container recreation

After the database is healthy, write a temporary probe row:

```powershell
docker compose exec -T db psql -U reading_app -d reading_app -c "CREATE TABLE compose_persistence_probe (probe_id text PRIMARY KEY); INSERT INTO compose_persistence_probe VALUES ('volume-check');"
```

Recreate the container while preserving the named volume:

```powershell
docker compose down
docker compose up -d
docker compose exec -T db pg_isready -U reading_app -d reading_app
docker compose exec -T db psql -U reading_app -d reading_app -c "SELECT probe_id FROM compose_persistence_probe;"
```

The query should return `volume-check`. Remove the probe table when finished:

```powershell
docker compose exec -T db psql -U reading_app -d reading_app -c "DROP TABLE compose_persistence_probe;"
```

### Password changes

`POSTGRES_PASSWORD` initializes the database user's password only when the
PostgreSQL data directory is first created. Changing it in `.env` later does
not change the existing database user's password. Update the role password in
PostgreSQL separately if needed; keep the local environment value in sync.
