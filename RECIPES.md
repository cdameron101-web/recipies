# Recipes PWA

A production-ready Progressive Web App for browsing recipes from [TheMealDB](https://www.themealdb.com/), with offline favorites, installable PWA support, and a secure Express API proxy.

> This app lives in the same repository as the [developer portfolio](./README.md) but is a **separate project** in `client/` and `server/`.

## Features

- **Search & browse** — Search recipes by name or filter by category
- **Recipe details** — Full ingredients, instructions, tags, and YouTube links
- **Favorites** — Save recipes locally via IndexedDB; view/add/remove offline
- **PWA** — Installable app with service worker, offline fallback, and precached shell
- **Dark mode** — Theme toggle with system preference detection
- **Accessible** — Keyboard navigation, semantic landmarks, ARIA labels, skip links
- **Secure** — API key hidden on the server; client only calls `/api/*`

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Client | React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, React Router, idb, sonner |
| Server | Node.js, Express, TypeScript, helmet, cors, compression |
| PWA | Manual service worker, Web App Manifest, IndexedDB |
| Data | TheMealDB v1 API (proxied) |

## Project Structure

```
├── portfolio/          ← Developer portfolio (separate Next.js app)
├── client/             ← Recipes PWA front-end
├── server/             ← Recipes API proxy
├── RECIPES.md          ← This file
└── README.md           ← Portfolio overview
```

## Setup

### Prerequisites

- Node.js 18+
- npm

### 1. Server

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

The API proxy starts at **http://localhost:5174**.

### 2. Client

```bash
cd client
npm install
npm run icons    # generate placeholder PNG icons
npm run dev
```

The app starts at **http://localhost:5173** with `/api` proxied to the server.

### Run both concurrently

Open two terminals — one for `server` and one for `client`.

## Environment Variables

### Server (`server/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `MEALDB_API_BASE` | `https://www.themealdb.com/api/json/v1` | TheMealDB API base URL |
| `MEALDB_API_KEY` | `1` | API key (test key `1` for development) |
| `PORT` | `5174` | Server port |
| `CLIENT_ORIGIN` | `http://localhost:5173` | CORS allowed origin (optional) |

> **Security:** Never commit `.env` or expose `MEALDB_API_KEY` to the client.

## PWA Details

### Install

1. Run the app in Chrome/Edge
2. Look for the install icon in the address bar
3. Or use DevTools → Application → Manifest → "Add to home screen"

### Offline Testing

1. Browse and favorite a few recipes while online
2. Open DevTools → Network → check **Offline**
3. Navigate to **Favorites** — saved recipes should load from IndexedDB
4. Open a favorited recipe's detail page — full data served from IndexedDB
5. Try a new navigation — you'll see the offline fallback page

### Service Worker Caching Strategies

| Resource | Strategy | Cache Name |
|----------|----------|------------|
| App shell (HTML, JS, CSS) | Precache on install | `precache-v1` |
| Meal images (themealdb.com) | Stale-While-Revalidate | `images-v1` |
| `/api/categories` | Stale-While-Revalidate | `runtime-v1` |
| `/api/search`, `/api/meal`, `/api/filter` | Network-First, cache fallback | `runtime-v1` |
| Navigation (SPA routes) | Network-First → offline.html fallback | `runtime-v1` |

## API Routes (Server Proxy)

| Route | TheMealDB Endpoint |
|-------|-------------------|
| `GET /api/search?s=` | `search.php?s=` |
| `GET /api/meal/:id` | `lookup.php?i=` |
| `GET /api/categories` | `categories.php` (in-memory TTL cache, 1 hr) |
| `GET /api/filter?c=` | `filter.php?c=` |
| `GET /api/random` | `random.php` |

## Build & Deploy

### Client

```bash
cd client
npm run build
npm run preview
```

Deploy `client/dist/` to Netlify, Vercel, or any static host. Proxy `/api/*` to your server URL.

### Server

```bash
cd server
npm run build
npm start
```

Deploy to Render, Railway, or any Node host.

## License

MIT
