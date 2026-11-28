# ServiceFlow AI

A learning-focused service booking SaaS prototype built with React, TypeScript, Express, and MongoDB.

## Current features

- Responsive landing page, booking flow, login form, and customer/business/admin dashboards.
- Express API for listing, creating, and updating booking status.
- MongoDB persistence when `MONGODB_URI` points to a reachable database.
- Demo in-memory booking data when `MONGODB_URI` is not configured. This data resets whenever the API restarts.
- Health endpoint reports whether the API is using `mongodb` or `memory-demo`.

**Authentication is demo-only.** Login does not yet provide production identity or access control. Do not use this prototype with real customer data until authentication and authorization are implemented.

## Requirements

- Node.js 20.19+ or 22.12+ (required by the current Vite version).
- npm.
- MongoDB Community Server locally, or a MongoDB Atlas database (optional for running the demo; required for persistence).

## Run locally

Open two terminals from this folder.

### 1. API

```powershell
cd server
Copy-Item .env.example .env
npm install
npm run dev
```

Edit `server/.env` and set `MONGODB_URI` to your local MongoDB or Atlas connection string. If no URI is set, the API intentionally uses temporary demo data.

### 2. Frontend

```powershell
cd client
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://127.0.0.1:5173`). The API defaults to `http://127.0.0.1:5000`; check `GET /api/health` to confirm the active database mode.

## Build and lint

```powershell
cd client
npm run build
npm run lint
```

## Environment files

- `server/.env.example`: API port, local host, allowed frontend origin, and MongoDB URI example.
- `client/.env.example`: frontend API URL and demo mode settings.
- Never commit `.env` or `.env.local`; the repository ignores them.

## Current limitations and next work

The project is not production-ready yet. Real authentication/authorization, automated test coverage, Gemini-backed features, deployment configuration, and monitoring remain on the roadmap. See `docs/learning-log.md` for progress.
