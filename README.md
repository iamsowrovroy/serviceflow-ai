# ServiceFlow AI

**Home-service bookings and job updates in one simple workspace.**

ServiceFlow is a prototype for small home-service businesses. It gives customers a clear way to request a service and gives providers one place to review bookings and update their status.

> **Project status:** This is an MVP prototype. The booking flow, dashboards, API, MongoDB persistence, and authentication are implemented. AI scheduling, payments, and a verified provider marketplace are not implemented yet.

## The problem it tackles

Small providers often manage requests across calls and messages. Details get scattered, requests are easy to miss, and it takes extra effort to remember which jobs are pending or confirmed.

ServiceFlow collects the job details in a booking form and keeps each request and its status in a provider dashboard. Customers can request home cleaning, plumbing, electrical, and heating or cooling services.

**Who it is for:** independent home-service providers and small service teams that need a lightweight way to collect and track bookings.

**Why a provider might pay for it:** it can reduce time spent sorting requests across channels and make it easier to see which jobs still need attention. The current project is a prototype; it does not include subscriptions or payment processing.

## What works today

- Responsive landing page, service catalog, and booking form.
- Customer and business sign-in and registration with email/password.
- Google sign-in using Google Identity Services and server-side ID-token verification.
- MongoDB-backed users and bookings when authentication is enabled.
- Customer dashboard for viewing bookings and business dashboard for changing booking status.
- Role-protected API routes for customer and business accounts.
- Demo mode for exploring the interface without real accounts.

The admin dashboard is for demonstration. Public registration creates customer or business accounts; an administrator must provision admin accounts.

## Not implemented yet

- AI-based service recommendations, job intake, or schedule planning.
- Provider search, verification, and marketplace matching.
- Online payments, subscriptions, reviews, and automated email or SMS updates.
- Production deployment, automated tests, and CI/CD.

## Tech stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** bcrypt password hashing, HttpOnly cookie sessions, Google Identity Services

## Run locally

Requirements: Node.js 20.19+ or 22.12+, npm, and MongoDB Community Server or a MongoDB Atlas database.

Open two terminals from the project root.

### 1. Start the API

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Set these values in `server/.env`:

```dotenv
PORT=5000
HOST=127.0.0.1
CLIENT_URL=http://127.0.0.1:5173
MONGODB_URI=mongodb://127.0.0.1:27017/serviceflow
AUTH_ENABLED=true
JWT_SECRET=replace-with-a-private-random-secret-at-least-32-characters-long
GOOGLE_CLIENT_ID=your-google-web-client-id.apps.googleusercontent.com
```

For local MongoDB, make sure the MongoDB service is running. For Google sign-in, create a **Web application** OAuth client in Google Cloud and use the same client ID in both environment files. Add `http://127.0.0.1:5173` as an authorized JavaScript origin and add your account as a test user while the OAuth app is in Testing mode.

Start the API:

```powershell
npm run dev
```

The API runs at `http://127.0.0.1:5000`. Check `http://127.0.0.1:5000/api/health` to confirm the database connection.

### 2. Start the frontend

In a second terminal:

```powershell
cd client
npm install
Copy-Item .env.example .env.local
```

Set these values in `client/.env.local`:

```dotenv
VITE_API_URL=http://127.0.0.1:5000/api
VITE_DEMO_MODE=false
VITE_DEMO_LOGIN=false
VITE_GOOGLE_CLIENT_ID=your-google-web-client-id.apps.googleusercontent.com
```

Start Vite and open the URL it prints:

```powershell
npm run dev
```

### Demo mode

To explore without MongoDB or real accounts, set both `VITE_DEMO_MODE=true` and `VITE_DEMO_LOGIN=true` in `client/.env.local`. Demo bookings and sessions stay in the browser and are not real authentication. Google sign-in is disabled in demo mode.

## Build and lint

```powershell
cd client
npm run build
npm run lint
```

## Security notes

- Never commit `.env`, `.env.local`, database connection strings, or private secrets. These files are ignored by Git.
- Use a private random `JWT_SECRET` of at least 32 characters for real authentication.
- Keep the Google OAuth app in Testing mode until its public OAuth setup is ready; only listed test users can sign in while testing.
- Do not use demo mode or placeholder secrets with real customer data.
