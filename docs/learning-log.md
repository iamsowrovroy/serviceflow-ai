# ServiceFlow AI Learning Log

## Completed
- Inspected the workspace and agreed on a learning-focused SaaS architecture.
- Scaffolded the React + TypeScript frontend with Vite.
- Built a responsive landing page, login form, booking flow, and customer, business, and admin dashboards.
- Added demo login/session behavior and a switchable API client.
- Created an Express REST API with booking list, create, status update, and health endpoints.
- Connected the frontend to the API and added an in-memory demo fallback.
- Added a Mongoose booking model and database connection path.
- Added environment examples and Git ignore rules for local secrets and generated files.
- Added customer/business account registration and email/password sign-in with bcrypt password hashing.
- Added Google Identity Services button integration and backend verification of Google's signed ID tokens.
- Added signed, HttpOnly session cookies, current-session and logout endpoints, and role checks on booking routes.
- Created a private GitHub repository and pushed the project to its `main` branch.

## Current topic
Authentication setup. The authentication code is implemented, but this computer currently has no MongoDB service or `mongod` executable, and no Google OAuth client ID has been configured. The existing local frontend remains in demo mode until those are provided.

## Implemented features
- Responsive React + TypeScript UI with role-specific dashboards.
- Email/password registration and sign-in, backed by bcrypt hashes and signed HttpOnly cookies when real authentication is enabled.
- Google sign-in through Google Identity Services; the server verifies the ID token and requires a verified Google email.
- Protected booking API routes with customer/business/admin role checks when authentication is enabled.
- Demo login remains available in the ignored local `.env.local` configuration.
- Booking API: `GET` and `POST /api/bookings`, `PATCH /api/bookings/:id/status`.
- MongoDB schema validation and JSON ID mapping.
- `GET /api/health` reports `mongodb` or `memory-demo`.
- Vite and Express local development setup.

## Bugs fixed
- Changed frontend npm scripts to call Vite, TypeScript, and Oxlint through Node because Windows command shims split this workspace path containing `&`.

## Skills learned
- React pages and routing, CSS responsive layout, frontend API calls.
- Express routes, middleware, request validation, and status codes.
- Environment variables and the MongoDB/Mongoose persistence path.

## Remaining topics
- Configure a local MongoDB or Atlas URI, private JWT secret, and Google OAuth Web client ID; confirm `/api/health` reports `mongodb`.
- Verify registration, email/password sign-in, Google sign-in, session persistence, logout, and booking role restrictions with real credentials.
- Add automated frontend/backend coverage, then review auth rate limiting and production cookie/CORS settings.
- Gemini API features.
- Docker and Docker Compose.
- GitHub Actions CI.
- Production deployment, monitoring, and maintenance.

## Next learning task
Create a Google OAuth 2.0 Web client ID, add `http://127.0.0.1:5173` as its authorized JavaScript origin, then set the client ID in both local environment files and configure MongoDB. Do not paste private database credentials or the JWT secret into chat; put them directly in the ignored `.env` files.
