# Reading App contributor guide

## Work on one GitHub issue at a time

- Start with one [GitHub issue](https://github.com/AnubihNut/reading-app/issues) from the Reading App Project. Read its acceptance criteria, README.md and the relevant files in docs/. The numbers in docs/07-backlog.md are planning items. Verify the actual issue number on GitHub.
- Keep the branch, changes, tests and review focused on that issue. Flag unrelated work for a separate issue. If scope is unclear or conflicts with the documented design, surface the conflict before implementing it.
- Check Git status first and preserve unrelated local changes. Follow the sequence in docs/06-roadmap.md as planning guidance. Create scaffolding only when the issue calls for it.
- Before marking work complete, check each acceptance criterion, include applicable validation and error handling, run relevant tests and update documentation as needed. Report checks run, failures and anything unverified.

### Git conventions

Use GitHub Flow with `main` as the integration branch. Follow the detailed
repository and contribution conventions in `docs/08-development-conventions.md`.

- Branch from updated `main` using `<type>/<issue-number>-<short-kebab-case-name>`, for example `feat/42-log-reading-session` (illustrative issue number).
- Keep commits focused and use Conventional Commits, for example `test: cover reading progress limits`. Link the issue in the pull request.

## Product and scope

Reading App is a working title for a warm, private personal library and reading tracker. Use docs/01-product-overview.md and docs/02-functional-requirements.md for product behavior.

- Support registration, sign-in and sign-out. Persist each user's private data across visits.
- Search an external catalogue, normalize available metadata, avoid duplicates where possible and support manual entry.
- Track want to read, currently reading, completed, paused and abandoned states, personal ratings and dates. Support manual progress updates, dated sessions with duration and pages, and per-book history.
- Provide status-based shelves and customizable personal shelves with multiple memberships. Support bookshelf, grid and list views, filtering and sorting. Show current reads, completions by period, pages read and reading time.
- Treat goals and streaks as optional later MVP work. Defer diary features, notes, quotes, tags, series management, richer customization, social features, public reviews and monetization.

Follow docs/05-ui-ux-design.md. Prioritize readable typography, covers, clear empty states and quick book entry and session logging. Show pages and percentage when the total is known. Preserve filters and view on return. Check desktop and narrow mobile layouts, contrast, keyboard navigation and form feedback.

## Repository and proposed architecture

The repository contains README.md, docs/, and reserved frontend, backend, and infra directories. The application directories are documented in docs/03-technical-architecture.md and docs/08-development-conventions.md.

- `frontend/` — Angular and TypeScript. Build responsive web first. Consider Ionic and Capacitor when mobile packaging is needed.
- `backend/` — Java and Spring Boot, Spring Security, Spring Data JPA with Hibernate, PostgreSQL and Flyway migrations.
- `infra/` — local Docker setup, including PostgreSQL via Docker Compose, and deployment configuration.
- `docs/` — product, engineering, design and planning references. GitHub hosts version control and planned CI.

Keep identity responsible for authentication and user context, catalogue for provider integration and normalized metadata, library for personal entries and shelves, and reading for sessions and progress. Statistics aggregates data read-only. Hide the catalogue provider behind an interface and keep provider DTOs separate from internal models.

Expose REST resources under `/api/v1` with OpenAPI/Swagger. Use API DTOs and keep JPA entities internal. Validate inputs server-side and return consistent errors.

## Coding and data conventions

Follow existing project formatting and tooling as they appear. Suggested naming defaults are PascalCase for Java and TypeScript types, camelCase for methods and variables, and snake_case for SQL columns. Use the domain terms in docs/04-database-design.md consistently.

- `Book` holds shared bibliography. `UserBook` holds status, progress, rating and dates. Preserve uniqueness of `(user_id, book_id)`. Removing a library entry must preserve the shared book.
- Link `ReadingSession` to `UserBook`. Use `ShelfBook` for membership and keep `(shelf_id, user_book_id)` unique.
- Validate session page ranges and nonnegative durations. Keep current page nonnegative and within the known page count. Support corrections to completion dates.

## Security and verification

- Derive identity from the authenticated security context. Never rely on client-supplied user IDs for authorization. Check ownership on every scoped read and write, including both sides of shelf membership and the data behind statistics.
- Store password hashes and keep secrets outside version control.
- Automate core business rules with the proposed JUnit, Mockito and Angular testing tools as appropriate. Cover progress boundaries, session validity, independent user records and denied cross-user access. Verify persistence constraints with repository tests.
- For release, exercise the end-to-end journey from registration through adding a book, logging a session, checking progress, shelving and returning after sign-in. Check the release checklist in docs/06-roadmap.md.
- No application build or test commands exist yet. Use the relevant project scripts or wrappers once available.

## Pending decisions

Document decisions in the relevant issue and project documentation when resolved. Keep these open until then.

- Technology versions, build and package tooling, authentication mechanism and deployment target.
- Google Books or Open Library, pending evaluation. The initial schema's fields and constraints may need refinement during implementation.
- Final name and visual identity, bookshelf rendering and customization controls, and whether the first MVP includes a running timer alongside manual logging.
- Adoption of the proposed naming and Git conventions above.
