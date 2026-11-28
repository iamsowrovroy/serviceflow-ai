# ServiceFlow AI

A learning-focused service booking SaaS prototype built with React, TypeScript, Express, and MongoDB.

## Current features

- Responsive landing page, booking flow, sign-in/register form, and customer/business/admin dashboards.
- Email/password account registration and sign-in, with password hashing and HttpOnly cookie sessions.
- Google Identity Services sign-in; the backend verifies Google's signed ID token before creating a session.
- Role-protected booking routes when real authentication is enabled.
- Express API for listing, creating, and updating booking status.
- MongoDB persistence when configured. With no `MONGODB_URI`, the API reports `memory-demo`; real authentication requires MongoDB.
- Demo mode remains available in the existing local environment for learning.

## Requirements

- Node.js 20.19+ or 22.12+.
- npm.
- MongoDB Community Server or a MongoDB Atlas database for persistent bookings and real accounts.
- A Google OAuth 2.0 Web client ID to enable Google sign-in.

## Run locally

Open two terminals from this folder.

### 1. Configure and run the API

```powershell
cd server
Copy-Item .env.example .env
npm install
```

Edit `server/.env`:

- Set `MONGODB_URI` to a running local MongoDB instance or Atlas connection string.
- Set `JWT_SECRET` to a private random value of at least 32 characters.
- Keep `AUTH_ENABLED=true` for real account sign-in.
- Set `GOOGLE_CLIENT_ID` to the Web client ID created in Google Cloud Console.

Then run:

```powershell
npm run dev
```

### 2. Configure and run the frontend

```powershell
cd client
npm install
Copy-Item .env.example .env.local
```

Set the same Google Web client ID in `client/.env.local` as `VITE_GOOGLE_CLIENT_ID`. In Google Cloud Console, add `http://127.0.0.1:5173` as an authorized JavaScript origin. Then run:

```powershell
npm run dev
```

Open the Vite URL printed in the terminal. The API defaults to `http://127.0.0.1:5000`; check `GET /api/health` for the active database mode.

### Demo mode

To continue using the local demo without a database, set `VITE_DEMO_LOGIN=true` and `VITE_DEMO_MODE=true` in `client/.env.local`. Demo accounts are browser-local and are not real authentication. Google sign-in is unavailable in demo mode.

## Build and lint

```powershell
cd client
npm run build
npm run lint
```

## Security and current limitations

Never commit `.env` or `.env.local`; these files are ignored. Do not use demo mode or placeholder secrets with real customer data. Authentication and Google sign-in code are implemented, but require MongoDB, a private JWT secret, and a Google OAuth client ID to run. Admin accounts must be provisioned by an administrator; public registration only creates customer or business accounts.

Gemini features, automated tests, Docker, CI/CD, production deployment, and monitoring remain on the roadmap. See `docs/learning-log.md` for progress.
