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

## Current topic
MongoDB integration. The code can persist bookings when a MongoDB server is configured. This computer currently has no MongoDB service or `mongod` executable, so the API is still using memory demo mode.

## Implemented features
- Responsive React + TypeScript UI with role-specific dashboards.
- Demo login only; it is not secure authentication.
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
- Connect a real MongoDB instance and verify persistent writes.
- Real authentication and role-based authorization.
- More robust validation, automated frontend/backend tests, and security review.
- Gemini API features.
- Docker and Docker Compose.
- Git/GitHub workflow and GitHub Actions CI.
- Production deployment, monitoring, and maintenance.

## Next learning task
Set `MONGODB_URI` to a local MongoDB or Atlas database, then confirm `/api/health` reports `mongodb`. After that, build real authentication and authorization one concept at a time.
