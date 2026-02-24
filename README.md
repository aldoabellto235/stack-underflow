# Stack Underflow

A Stack Overflow-inspired Q&A web app built with React 19, TypeScript, and Vite. Users can log in, browse questions, post new ones, and comment — with full ownership controls for editing and deletion.

---

## Setup

**Prerequisites:** Node.js 18+

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

Other commands:

```bash
npm run build    # Production build
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

---

## Approach

### Tech Stack

| Layer | Choice |
|---|---|
| UI | React 19 + TypeScript |
| Routing | React Router DOM 7 |
| State | React Context API |
| Build | Vite 7 |
| Styling | Plain CSS with custom properties |

### Architecture

State is managed through two Context providers:

- **`AuthContext`** — tracks the logged-in user (login/logout)
- **`QuestionsContext`** — holds all questions and comments in memory, exposes CRUD operations

Routes are protected by a `ProtectedRoute` wrapper that redirects unauthenticated users to `/login`.

```
/login              → LoginPage
/                   → QuestionsPage       (auth required)
/questions/:id      → QuestionDetailPage  (auth required)
```

### Features

- **Auth** — any username/password pair is accepted; the username is used as the author identity
- **Questions** — create, edit, delete (owner-only), change status (`open` → `answered` → `closed`)
- **Filtering** — filter questions by status via tab bar
- **Comments** — add, edit, delete (owner-only) on any question
- **Seed data** — 6 realistic sample questions with comments pre-loaded on startup

### Design

Dark-themed with a golden accent (`#e8b84b`). Typography uses **Bricolage Grotesque** for headings, **Instrument Sans** for body text, and **JetBrains Mono** for timestamps and metadata. Card reveal uses staggered CSS animations on load.

---

## Assumptions & Known Limitations

- **No persistence** — state is in-memory only; a page refresh resets everything to the seed data.
- **No real authentication** — any credentials are accepted. The username field is the sole source of identity for ownership checks.
- **No backend** — fully client-side. Extending to a real API would mean replacing Context actions with `fetch`/`axios` calls; the data shapes are already backend-ready.
- **Single-user session** — the app doesn't support multiple concurrent users or sessions.
- **No search** — questions can only be filtered by status, not searched by text.
- **No pagination** — all questions render in a single list; performance degrades with large datasets.
- **No rich text** — question descriptions and comments are plain text only.
