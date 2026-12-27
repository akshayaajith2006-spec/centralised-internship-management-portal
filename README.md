# Centralised Internship Management Portal

A web portal that manages an internship from student registration to a verifiable certificate.

## Features and roles

| Role | Can do |
|---|---|
| Student | Register, manage profile, apply, upload PDF documents, view project, submit progress, download certificate |
| Mentor | View assigned students and projects, give feedback, recommend completion |
| Coordinator | Review applications, assign projects and mentors, verify completion, issue certificates |
| Admin | Staff actions, plus user roles |

Completion is allowed only after the project has started and its milestones are done.

## Tech stack

React and Vite (frontend), Node.js and Express (backend), MySQL 8.4 (database).

## Setup

### 1. Database (MySQL, as root)

```sql
CREATE DATABASE internship_portal;
USE internship_portal;
SOURCE database/schema.sql;
CREATE USER 'portal_app'@'localhost' IDENTIFIED BY 'choose-a-strong-password';
GRANT SELECT, INSERT, UPDATE, DELETE ON internship_portal.* TO 'portal_app'@'localhost';
```

Run the `mysql` client from the project folder so the `SOURCE` path is found.

### 2. Backend (port 5000)

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `.env`:

- `DB_USER=portal_app` and the password you chose
- `DB_NAME=internship_portal`
- `SESSION_SECRET` and `CERT_SECRET`: two different long random values

Never commit `.env`. Then start the server:

```bash
npx nodemon src/server.js
```

On Windows PowerShell, use `npx.cmd nodemon src/server.js`.

### 3. Frontend (port 5173)

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Requests to `/api` are forwarded to the backend.

## Creating staff accounts

New accounts are always students. For the first staff account, run in MySQL:

```sql
UPDATE users SET role='admin' WHERE email='user@example.com';
```

Use `coordinator` or `mentor` for the other roles.

## Demo flow

1. A student registers, completes the profile and applies.
2. A coordinator or admin approves the application and assigns a project and mentor.
3. The student submits progress and the mentor gives feedback.
4. Staff verify completion and issue the certificate.
5. The student downloads it, and anyone can open its verification link.

## Security

- Passwords are hashed with bcrypt.
- Sessions are stored in MySQL.
- Role and ownership checks run on the backend.
- Login is rate limited and request origins are checked.
- Uploads are limited to PDF files.
- The app uses a database user with limited permissions.
- Sensitive actions are recorded in an audit log.

## Limitations

- Runs locally only; not deployed, so HTTPS and database TLS are not set up.
- The login page has no separate Coordinator option.

## API

See [docs/API.md](docs/API.md).
