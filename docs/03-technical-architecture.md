# Technical architecture

## Proposed stack
| Layer | Technology |
|---|---|
| Frontend | Angular + TypeScript |
| UI / mobile path | Ionic + Capacitor (when mobile packaging is needed) |
| Backend | Java + Spring Boot |
| Persistence | PostgreSQL + Spring Data JPA / Hibernate |
| Schema migrations | Flyway |
| Security | Spring Security |
| API contract | REST + OpenAPI / Swagger |
| Testing | JUnit, Mockito, Angular testing tools |
| Local environment | Docker |
| Version control / CI | GitHub |

This is the proposed baseline, not a requirement to introduce every technology in the first commit. Build a maintainable web MVP first; add Capacitor when the web experience is stable.

## High-level structure
- `frontend/`: Angular application.
- `backend/`: Spring Boot application.
- `docs/`: product and engineering documentation.
- `infra/`: local development infrastructure and deployment configuration.

## Backend boundaries
- **Identity:** authentication and user context.
- **Catalogue:** external provider integration and normalized book metadata.
- **Library:** user-owned books, statuses, shelves, and ratings.
- **Reading:** sessions, progress, and goals.
- **Statistics:** read-only aggregation of library and session data.

## Important design principle
Separate a shared bibliographic `Book` from a user's `UserBook`. The same book can belong to many users, while each user has independent status, progress, rating, and dates.

## API conventions
- REST resources under `/api/v1`.
- DTOs at the API boundary; do not expose JPA entities directly.
- Validate inputs on the server.
- Enforce ownership in every user-scoped operation.
- Keep external provider DTOs separate from the internal catalogue model.

## External catalogue
Evaluate Google Books and Open Library before committing. Encapsulate the provider behind an interface so it can be replaced without changing library logic.

## Security
- Every user-owned resource must be scoped to the authenticated user.
- Never trust a user ID supplied by the client when the identity is available from the security context.
- Store secrets outside source control.
