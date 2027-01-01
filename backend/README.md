# Backend

Spring Boot REST API for Reading App. The application is organized as a
feature-based modular monolith under `io.github.anubihnut.readingapp`, with
planned identity, catalogue, library, reading, and statistics features.

## Requirements

- JDK 21
- Network access on the first Maven Wrapper run to download Maven and project dependencies
- A working Docker Engine for backend tests, which use PostgreSQL Testcontainers

No global Maven installation is required. The Maven distribution is pinned to
3.9.12 in `.mvn/wrapper/maven-wrapper.properties`.

## Start local PostgreSQL

Create `infra/.env` from `infra/.env.example`, replace the blank password with a
non-empty local password, and choose a host port if needed. The Compose service
defaults to port 5432; the current local setup may use 55432. From the repository
root:

```powershell
Set-Location infra
docker compose up -d
docker compose ps
docker compose exec -T db pg_isready -U reading_app -d reading_app
```

The named database volume preserves data when containers are recreated. Avoid
`docker compose down -v`, which removes that volume.

## Run locally

Spring Boot does not load `infra/.env` automatically. From `backend/`, use this
PowerShell procedure to read the simple dotenv assignments without executing the
file. It accepts blank lines, full-line comments, and `KEY=VALUE` assignments
with optional matching single or double quotes. Quoted values may not contain
escaped quotes or span multiple lines; avoid inline comments and quote values
containing spaces or comment characters.

```powershell
$envFile = Join-Path (Split-Path (Get-Location) -Parent) 'infra/.env'
if (-not (Test-Path -LiteralPath $envFile)) {
    throw "Missing $envFile. Create it from infra/.env.example first."
}

$dotenv = @{}
foreach ($line in Get-Content -LiteralPath $envFile) {
    if ($line -match '^\s*(#.*)?$') { continue }
    if ($line -notmatch '^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$') {
        throw 'Unsupported .env line. Use simple KEY=VALUE assignments.'
    }
    $key = $Matches[1]
    $value = $Matches[2]
    if ($value.StartsWith('"') -or $value.StartsWith("'")) {
        $quote = $value.Substring(0, 1)
        if ($value.Length -lt 2 -or -not $value.EndsWith($quote)) {
            throw "Unmatched quote for $key in infra/.env."
        }
        $value = $value.Substring(1, $value.Length - 2)
    }
    $dotenv[$key] = $value
}

$dbPassword = $dotenv['POSTGRES_PASSWORD']
if ([string]::IsNullOrWhiteSpace($dbPassword)) {
    throw 'POSTGRES_PASSWORD is missing or empty in infra/.env.'
}
$dbPort = if ([string]::IsNullOrWhiteSpace($dotenv['POSTGRES_PORT'])) { '5432' } else { $dotenv['POSTGRES_PORT'] }

$env:DB_HOST = 'localhost'
$env:DB_PORT = $dbPort
$env:DB_NAME = 'reading_app'
$env:DB_USERNAME = 'reading_app'
$env:DB_PASSWORD = $dbPassword
Remove-Variable dbPassword, dotenv

.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
```

The values are process-scoped and do not modify persistent or global environment
settings. `POSTGRES_PORT` maps to `DB_PORT` and defaults to 5432 when absent;
`POSTGRES_PASSWORD` maps to `DB_PASSWORD`. `DB_HOST`, `DB_NAME`, and
`DB_USERNAME` can be changed in the current PowerShell session if needed. The
backend connects to `localhost` because it runs on the host rather than inside
the Compose network.

The server listens on port 8080. The health endpoint is available at
`http://localhost:8080/actuator/health`. Only health is exposed over HTTP, and
health details are hidden.

## Flyway migrations

Migrations live in `src/main/resources/db/migration/` and use Flyway's
`V<version>__<description>.sql` naming convention. Version numbers must increase
for new migrations. Do not edit a migration after it has been applied: Flyway
stores a checksum in `flyway_schema_history` and validation will fail if the
file later differs. Add a new versioned migration for each schema change.

The initial V1 migration records a comment on PostgreSQL's `public` schema and
does not create application tables. Issue #7 owns the catalogue and library
schema. Flyway validation is enabled globally; baseline-on-migrate is disabled
and Flyway clean is disabled.

Inspect applied migrations from `infra/`:

```powershell
docker compose exec -T db psql -U reading_app -d reading_app -c "SELECT installed_rank, version, description, success FROM flyway_schema_history ORDER BY installed_rank;"
```

The migration integration test verifies the V1 history row and schema comment,
then closes and starts a real Spring application context again against the same
Testcontainers database to verify V1 remains recorded exactly once.

## Build and test

Run from `backend/`:

```powershell
.\mvnw.cmd --batch-mode clean verify
.\mvnw.cmd test
```

Tests start an isolated `postgres:17.12-bookworm` Testcontainers database and
override datasource connection properties with its generated URL, username,
password, and port. They never use the local Compose database. A working Docker
Engine is required; Docker startup failures fail the test run rather than
skipping database tests.

## Troubleshooting

- If Compose reports a missing password, set a non-empty `POSTGRES_PASSWORD` in
  `infra/.env`. Do not paste it into committed files or command output.
- If the app cannot connect, check `docker compose ps`, the database health
  status, and that `DB_PORT` matches `POSTGRES_PORT` (or 5432 when unset).
- If Flyway reports a checksum mismatch, inspect migration history and recover
  by restoring the applied migration file or adding a new migration. Do not run
  Flyway clean or delete the PostgreSQL volume.
- If a Testcontainers test fails before Spring starts, verify that Docker Engine
  is running and accessible to the current shell.
