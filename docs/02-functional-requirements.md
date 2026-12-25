# Functional requirements

## 1. Account and profile
- Register, sign in, and sign out.
- Keep each user's library and reading data private.
- Persist data across sessions.

## 2. Book catalogue
- Search external book catalogues (Google Books or Open Library; final provider to be selected).
- Add a book from search results.
- Allow manual book creation when a title is unavailable.
- Store title, subtitle, description, cover, ISBN, page count, publication date, language, authors, and genres when available.
- Avoid duplicate catalogue records where possible.

## 3. Personal library
- Add a catalogue book to the user's library.
- Track status: want to read, currently reading, completed, paused, and abandoned.
- Store personal rating and start/finish dates.
- Support notes/tags in a later iteration.
- A catalogue book must be independent from a user's copy/reading record.

## 4. Reading tracker
- Record reading sessions with date, duration, and pages read (or start/end page).
- Update current page and percentage progress.
- Support manual progress updates.
- Show reading history for a book.
- Provide reading goals and streaks as a later MVP enhancement if time permits.

## 5. Shelves and views
- Provide bookshelf, grid, and list views.
- Include default shelves based on reading status.
- Allow users to create, rename, and delete custom shelves.
- Allow one user-book to appear on multiple shelves.
- Filter and sort by status, author, genre, series, rating, and dates where data exists.
- Allow a basic appearance configuration for shelves.

## 6. Dashboard and statistics
- Show currently reading books and quick progress.
- Show books completed in a selected period.
- Show pages read and reading time.
- Show progress toward a reading goal when goals are implemented.

## 7. Quality attributes
- Responsive web interface.
- Accessible contrast, keyboard navigation, and clear form validation.
- Secure authentication and authorization.
- Server-side validation and consistent error responses.
- Automated tests for core business rules.
