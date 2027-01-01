# Development conventions

These conventions establish shared defaults for repository changes. Stack
specific tooling and commands will be documented when the frontend and backend
are bootstrapped.

## Repository layout

The repository contains independent frontend and backend applications, shared
project documentation, and infrastructure configuration.

| Path | Responsibility |
| --- | --- |
| `frontend/` | Angular and TypeScript web application, with an Ionic and Capacitor path for mobile packaging. |
| `backend/` | Spring Boot REST API and domain logic. |
| `infra/` | Local infrastructure and deployment configuration. |
| `docs/` | Product, design, architecture, planning, and engineering documentation. |

Organize frontend code by feature. Keep shared components and application-wide
services in clear shared locations. Organize backend code by the identity,
catalogue, library, reading, and statistics domains. Introduce finer package
boundaries when implementation needs them.

## Naming

| Element | Convention | Example |
| --- | --- | --- |
| Java types and TypeScript types | PascalCase | `ReadingSession` |
| Methods and variables | camelCase | `recordSession` |
| Java packages | lowercase | `catalogue` |
| Angular files and directories | kebab-case | `reading-session.ts` |
| SQL tables and columns | snake_case | `reading_sessions`, `current_page` |
| REST resources | plural kebab-case | `/api/v1/reading-sessions` |
| JSON properties | camelCase | `currentPage` |
| Documentation files | numbered kebab-case where numbered | `08-development-conventions.md` |

Use domain terms consistently. A catalogue `Book` is shared bibliographic
metadata. A `UserBook` is one user's library and reading record.

## Branching

Use GitHub Flow with `main` as the integration branch. Start each issue branch
from an updated `main`, keep it focused on one issue, and merge reviewed pull
requests into `main`.

Use this branch format:

```text
<type>/<issue-number>-<short-kebab-case-description>
```

Examples include `feat/42-log-reading-session` and
`docs/44-api-documentation`. Common types are `feat`, `fix`, `docs`, `chore`,
`refactor`, `test`, `ci`, and `build`.

## Commits

Use the Conventional Commits format:

```text
<type>(<optional-scope>): <imperative summary>
```

Examples:

```text
chore: define repository structure
docs: document development conventions
fix(reading): validate session page ranges
```

Use lowercase types, imperative summaries, and focused commits. Omit the final
period. Keep the summary concise, preferably within 72 characters. Add a body
when context about the change is useful.

## Pull requests

- Open one primary issue per pull request and target `main`.
- Use a descriptive title following the commit format.
- Link the issue with `Closes #<number>` when the pull request completes it.
- Summarize the change and relevant decisions.
- Report checks run and identify anything that remains unverified.
- Include screenshots for user-facing visual changes.
- Prefer squash merging to keep the `main` history concise.

## Development practices

- Keep changes within the selected issue's acceptance criteria.
- Check Git status before editing and preserve unrelated local changes.
- Follow the roadmap as planning guidance and avoid speculative scaffolding.
- Keep credentials and secrets out of version control. Commit safe examples
  such as `.env.example` when configuration needs documenting.
- Validate user input on the server and derive authorization identity from the
  authenticated security context.
- Add relevant automated tests and update documentation as implementation
  introduces runnable checks.
- Use the repository's scripts and wrappers once available.

## Formatting

The root `.editorconfig` defines shared whitespace and line-ending defaults.
Language-specific formatters and linters will be selected in the relevant
bootstrap issues.

## Continuous integration

The `CI` workflow in `.github/workflows/ci.yml` runs on pushes to `main`, pull
requests targeting `main`, and manual dispatch from the Actions tab. Newer runs
for the same branch or pull request cancel obsolete runs. The workflow token
has read-only `contents` permission.

The independent `Frontend` and `Backend` jobs run on `ubuntu-latest` with a
20-minute timeout. Frontend uses Node.js 24.24.0 and npm 11.21.3, installs from
the lockfile with `npm ci`, then runs lint, formatting checks, non-watch tests,
and the production build. Backend uses Temurin Java 21 and the Maven Wrapper to
run `./mvnw --batch-mode clean verify`. Backend verification starts an isolated
PostgreSQL 17.12 Testcontainers database, so it requires a working Docker Engine
on the runner and for local backend verification. The GitHub-hosted Ubuntu
runner provides Docker; no PostgreSQL service or workflow change is needed.
Failures in any command fail its job.

To inspect a failed run, open the repository's **Actions** tab, choose the CI
run, select the failed job, and expand the failed step's log. Check the tool
version and the first error in that step before rerunning. Feature-branch pushes
do not trigger CI; open a pull request targeting `main` or use **Run workflow**
for a manual run.

### Local validation

Use Node.js 24.24.0 and npm 11.21.3 for frontend checks. From PowerShell:

```powershell
Set-Location frontend
node --version
npm --version
npm ci
npm run lint
npm run format:check
npm run test -- --watch=false
npm run build
```

The Angular unit-test builder uses Vitest. `--watch=false` and the workflow's
`CI=true` environment make the test command non-interactive.

For the backend on Linux or macOS:

```bash
cd backend
./mvnw --batch-mode clean verify
```

On Windows PowerShell, use the Windows wrapper:

```powershell
Set-Location backend
.\mvnw.cmd --batch-mode clean verify
```

### Branch protection check names

If branch protection is configured later, select these required status checks:

- `CI / Frontend`
- `CI / Backend`
