# Database design

Initial relational model. Refine constraints and fields during implementation.

## Core entities

### User
- id (PK)
- email (unique)
- password_hash
- display_name
- created_at, updated_at

### Book
Shared catalogue metadata:
- id (PK)
- title, subtitle, description
- isbn_10, isbn_13
- page_count, language, published_at
- cover_url
- provider, provider_book_id
- created_at, updated_at

### Author
- id (PK)
- name

### BookAuthor
- book_id (FK)
- author_id (FK)
- author_order

### UserBook
A user's personal relationship with a catalogue book:
- id (PK)
- user_id (FK)
- book_id (FK)
- status
- current_page
- rating
- started_at, finished_at
- created_at, updated_at
- Unique constraint: (user_id, book_id), unless a future use case explicitly supports multiple editions/copies.

### Shelf
- id (PK)
- user_id (FK)
- name
- description
- sort_order
- appearance_config (optional JSON)
- created_at, updated_at

### ShelfBook
- shelf_id (FK)
- user_book_id (FK)
- added_at
- Unique constraint: (shelf_id, user_book_id)

### ReadingSession
- id (PK)
- user_book_id (FK)
- started_at, ended_at
- duration_minutes
- start_page, end_page
- pages_read
- notes (optional)
- created_at

### ReadingGoal (later MVP)
- id (PK)
- user_id (FK)
- goal_type
- target_value
- period_start, period_end

## Relationships
- User 1—N UserBook.
- Book 1—N UserBook.
- Book N—M Author through BookAuthor.
- User 1—N Shelf.
- Shelf N—M UserBook through ShelfBook.
- UserBook 1—N ReadingSession.
- User 1—N ReadingGoal.

## Integrity rules
- A user may only read or modify their own UserBook, Shelf, and ReadingSession records.
- A session's page range must be valid and its duration cannot be negative.
- Current page cannot be negative and should not exceed page_count when page_count is known.
- A completed book should have a finish date; allow corrections rather than enforcing a rigid workflow.
- Deleting a user-owned library entry must not delete the shared catalogue Book.
