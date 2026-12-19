# NEXORA — Workspace foundation

A runnable full-stack starter for the NEXORA enterprise workspace concept. It includes a React + TypeScript dashboard, NestJS API, PostgreSQL persistence, JWT authentication, workspace creation, project management, task management and activity summaries.

## Run locally with Docker
1. Install Docker Desktop and start it.
2. Copy `.env.example` to `.env`.
3. Change `POSTGRES_PASSWORD` and `JWT_SECRET` before exposing this service. Use a long random JWT secret.
4. Run `docker compose up --build`.
5. Open http://localhost:8080. The API health check is http://localhost:4000/api/health.

The first user registration creates an organisation and makes the user its OWNER. Register with a password of at least 8 characters.

## Local development without Docker
- Start PostgreSQL and configure `DATABASE_URL` in `backend/.env` or the root `.env`.
- Backend: `cd backend && npm install && npx prisma generate && npx prisma db push && npm run start:dev`.
- Frontend: `cd frontend && npm install && npm run dev`. Set `VITE_API_URL=http://localhost:4000/api` in the frontend environment.

## API currently implemented
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/me` (Bearer token)
- `GET /api/dashboard` (Bearer token)
- `GET|POST /api/projects` (Bearer token)
- `GET|POST /api/tasks` (Bearer token)
- `PATCH /api/tasks/:id` (Bearer token)

## Feature status — read before deployment
**Implemented in this foundation:** responsive dark dashboard, registration/login, bcrypt password hashing, JWT-protected API, organisation creation, project and task CRUD basics, activity entries, PostgreSQL schema, Docker build/run setup.

**Not implemented yet:** OTP/email verification, Google OAuth, refresh-token rotation, MFA, SAML/OIDC SSO, fine-grained/custom RBAC, multi-organisation switching UI, invitations, realtime chat/presence, rich collaborative docs, calendar sync, AI assistant, workflow builder, advanced analytics/export, file storage, GitHub/GitLab integrations, marketplace, payment/subscriptions, audit console, backup/DR automation, monitoring and full automated test suite. Navigation entries for future areas are informational, not completed features.

## Production hardening required
This is a deployable development foundation, not a production-certified enterprise SaaS. Before public production use, add HTTPS/reverse proxy, secure cookie or refresh-token strategy, rate limiting, CSRF strategy, email verification, password reset, strict CORS allowlist, structured logging, backups, migrations, tests, monitoring, secrets management, file scanning, privacy/retention policies and a security review. Replace the default Docker database credentials and JWT secret. Configure a persistent database volume and backup schedule.

## Architecture
The initial delivery is a modular-monolith foundation. It deliberately avoids adding Kafka, Redis, MongoDB or Kubernetes without implemented workloads that justify them.
