# Todo App

Author: ISDR Miguel Torres

Last updated: 2025-09-23

## Summary

Sample application for managing tasks (TODO) built with Next.js (App
Router), Tailwind CSS, and Font Awesome. It includes a mock API inside
`src/app/api` that exposes endpoints to fetch, create, and update tasks.
It is designed as a technical exercise/demo that demonstrates: usage of
Next.js router, optimizations with `memo` to avoid unnecessary
re-renders, use of Tailwind for a minimalist "metaverse-style" design,
and unit testing with Jest for the endpoints.

## Technologies

-   Node.js
-   Next.js (App Router)
-   Tailwind CSS
-   Font Awesome
-   Jest (testing)

## Project Structure (overview)

-   `src/app/` -- Next.js App Router pages and main interface
    -   `page.tsx`, `layout.tsx`, etc.
-   `src/app/api/todos/` -- mock endpoints (GET, POST)
-   `src/app/api/todos/[id]/` -- mock endpoints for a todo by id (PATCH,
    DELETE if applicable)
-   `src/components/` -- `AddTodo.tsx`, `TodoItem.tsx`, `TodoList.tsx`
-   `src/lib/mockData.ts` -- sample data
-   `src/types/todo.ts` -- Todo type definition
-   `__tests__/` -- unit tests with Jest

## Data Model

Todos (type Todo) have at least the following fields:

-   `id`: string \| number
-   `title`: string
-   `completed`: boolean
-   `owner`: string \<-- field added to all objects as required

Example:

``` json
{
  "id": "1",
  "title": "Buy groceries",
  "completed": false,
  "owner": "Miguel"
}
```

## Features Implemented

-   Create a new task.
-   Edit an existing task (patch via mock API).
-   Delete a task (if implemented in the mock API).
-   Use of `memo` in relevant components to avoid unnecessary
    re-renders.
-   Integration of an `owner` field across the implementation (model,
    UI, and mock API).
-   Mock endpoints that return the received body or dummy data.
-   Unit tests with Jest for each mock endpoint in `__tests__/`.

## Installation & Development

Requirements: Node.js (v16+ recommended) and npm or pnpm.

Install dependencies:

``` bash
npm install
# or
pnpm install
```

Run in development mode:

``` bash
npm run dev
# or
pnpm dev
```

Open http://localhost:3000 in your browser.

## Build & Production

``` bash
npm run build
npm start
```

## Mock API

The mock API implementation is inside `src/app/api/todos` and
`src/app/api/todos/[id]`.

Main routes (examples):

-   `GET /api/todos` --- returns a list of dummy tasks.
-   `POST /api/todos` --- receives a body with the new task and returns
    it (mocked).
-   `PATCH /api/todos/:id` --- receives a body with changes and returns
    the updated object (mocked).

Note: These routes are designed as mocks; they respond with the received
content or with sample data defined in `src/lib/mockData.ts`.

## Testing

Basic unit test coverage is included for the mock endpoints using Jest.
Tests are located in `__tests__/`.

Run tests:

``` bash
npm test
# or
pnpm test
```

The tests use `jest`, with configuration found in `jest.config.js` and
`jest.setup.js`.

## Implementation Notes & Best Practices Followed

-   Added the `owner` field to the model and propagated it through UI
    and API.
-   Presentation components optimized with `React.memo` / `useMemo`
    where appropriate to reduce re-renders.
-   Tailwind classes applied in components for a minimalist
    "metaverse-style" design --- neutral colors with bright accents.
-   Icons with Font Awesome where needed.

## Useful Commands

-   Install dependencies: `npm install`
-   Development: `npm run dev`
-   Build: `npm run build`
-   Tests: `npm test`

## What's Missing / Suggested Next Steps

-   Add real persistence handling (localStorage or actual backend).
-   Add E2E tests (e.g., Playwright) to validate UI.
-   Add stronger form validations and error messages in the UI.
