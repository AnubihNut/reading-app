# Reading App

A cozy personal library and reading tracker. The working name is provisional.

**Your books. Your shelves. Your stories.**

## Product scope

The MVP focuses on:
- Managing a personal book library.
- Tracking reading status, page progress, and reading sessions.
- Organizing books with custom shelves.
- Switching between bookshelf, grid, and list views.
- Viewing basic reading statistics.

Social features, community, and monetization are planned only after the MVP.

## Proposed technology

- Frontend: Angular + TypeScript.
- Backend: Java + Spring Boot.
- Database: PostgreSQL + Spring Data JPA.
- Migrations: Flyway.
- Security: Spring Security.
- API: REST / OpenAPI.
- Local development: Docker.

See [technical architecture](docs/03-technical-architecture.md) for details.

## Documentation

- [Product overview](docs/01-product-overview.md)
- [Functional requirements](docs/02-functional-requirements.md)
- [Technical architecture](docs/03-technical-architecture.md)
- [Database design](docs/04-database-design.md)
- [UI/UX direction](docs/05-ui-ux-design.md)
- [Roadmap](docs/06-roadmap.md)
- [Initial backlog](docs/07-backlog.md)
- [Development conventions](docs/08-development-conventions.md)

## Repository structure

- `frontend/` — Angular and TypeScript web application, with an Ionic and
  Capacitor path for mobile packaging.
- `backend/` — Spring Boot REST API and domain logic.
- `infra/` — local infrastructure and deployment configuration.
- `docs/` — product, design, architecture, planning, and engineering guides.

See the [development conventions](docs/08-development-conventions.md) for
branching, commit, pull request, naming, and formatting defaults.

## Development status

The repository currently contains the initial product and technical documentation. Implementation has not started yet.

Track implementation work in [GitHub Issues](https://github.com/AnubihNut/reading-app/issues) and the associated GitHub Project.

## Core domain principle

A catalogue **Book** represents shared bibliographic metadata. A **UserBook** represents one user's relationship with that book, including their status, progress, rating, and dates. This keeps personal reading data independent between users.
