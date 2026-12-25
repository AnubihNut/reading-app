# Roadmap

Planning assumption: approximately 8–12 hours per week. The sequence is more important than fixed calendar dates; adjust sprint size to actual availability.

| Sprint | Focus | Outcome |
|---|---|---|
| 1 | Project foundation | Repository structure, Angular app, Spring Boot app, local PostgreSQL, basic CI |
| 2 | Domain and persistence | Initial schema, entities, migrations, repository tests |
| 3 | Authentication | Registration/login, protected routes, user-scoped data |
| 4 | Book catalogue | Search provider, normalize metadata, add books to personal library |
| 5 | Reading tracker | Status, progress, session logging, reading history |
| 6 | Shelves and library views | Custom shelves, bookshelf/grid/list, sorting and filters |
| 7 | Home and statistics | Dashboard, completed books, pages and reading time |
| 8 | Hardening and release | End-to-end tests, accessibility pass, deployment, documentation |

## MVP release checklist
- [ ] User can register, sign in, and sign out.
- [ ] User can search for and add a book; manual entry is available.
- [ ] User can change a book's reading status.
- [ ] User can log a reading session and update progress.
- [ ] User can see reading history and basic statistics.
- [ ] User can organize books on shelves and switch library views.
- [ ] Data persists and is isolated by user.
- [ ] Core flows have automated tests.
- [ ] Application is deployed and has setup instructions.

## After MVP
- Reading diary, notes, and quotes.
- Tags, series management, richer shelf customization.
- Social profiles, friends, reviews, and shared reading challenges.
- Freemium features or other monetization experiments. Do not build payments before validating retention and demand.
