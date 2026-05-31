# Library App

A book discovery app built with React 19, TypeScript, and Material UI. Search millions of titles via the [Open Library](https://openlibrary.org) API, browse results with pagination, and view detailed book pages.

## Features

- Full-text book search with URL-driven state (shareable, back-button safe)
- Paginated results grid
- Book detail page with cover, authors, publisher, pages, and description
- Previously viewed books persisted in `localStorage`
- Responsive layout — 2 → 3 → 4 → 5 columns across breakpoints

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

## Environment variables

Copy `.env.example` to `.env` (defaults point to the public Open Library API):

```
VITE_API_BASE_URL=https://openlibrary.org
VITE_COVERS_BASE_URL=https://covers.openlibrary.org
```

## Scripts

| Command            | Description              |
| ------------------ | ------------------------ |
| `npm run dev`      | Start dev server         |
| `npm run build`    | Production build         |
| `npm run preview`  | Preview production build |
| `npm run lint`     | Run ESLint               |
| `npm run test`     | Run tests in watch mode  |
| `npm run test:run` | Run tests once (CI)      |

## Tech stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite 8](https://vite.dev) — build tool
- [React Router v7](https://reactrouter.com) — client-side routing
- [Material UI v9](https://mui.com) — component library
- [Vitest](https://vitest.dev) + [Testing Library](https://testing-library.com) — unit tests

## Project structure

```
src/
├── api/          # Open Library API integration
├── components/   # Reusable UI (BookCard, BookContainer, SearchBar, ErrorBoundary, Navbar)
├── hooks/        # Custom hooks (useBookSearch, useBookDetail, useLocalStorage)
├── layouts/      # Page layout wrappers
├── pages/        # Route-level components (Landing, BookDetail, NotFound)
├── types/        # TypeScript interfaces
└── test/         # Test setup
```
