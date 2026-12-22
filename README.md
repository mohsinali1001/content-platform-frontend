# Content Platform: frontend

Reader and admin interface. Stack: React, Vite, Tailwind CSS 4, React Router, react-markdown.

## Setup and run
Needs Node 20.19+ and the backend running (see its README, which also covers creating the admin account).

    npm ci
    cp .env.example .env      # Windows: copy .env.example .env
    npm run dev               # http://localhost:5173

`VITE_API_BASE_URL` is the backend API address (default http://localhost:5000/api).

## Checks
    npm run lint
    npm run build

## API used
Auth, articles, admin articles and subscription endpoints; see PROJECT_CONTEXT.md.
