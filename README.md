# Reddit Feed

A small Reddit-inspired feed built with React and Vite.

## Getting started

```bash
npm install
npm run dev
```

## Features

- Simulated authentication
- Create posts and upvote other users' posts
- Dynamic sorting by upvotes, then newest first
- Matching colors for equal vote counts
- Sound feedback on successful upvotes

## Learning Choices

- **Zustand** — exploring shared state management as a lightweight alternative to Redux.
- **React Router** — learning client-side routing through the `/feed` route.
- **button-sounds** — exploring auditory feedback in user interactions.
- **JSON** — providing initial dummy data.
- **Service layer** — practising separation of responsibilities.

## State Management

Posts and votes are stored in shared Zustand state.
Refreshing the page restores the initial JSON data.
Local Storage persistence is intentionally not implemented.