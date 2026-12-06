# Login Test

A small Next.js + PostgreSQL registration/login demo. It includes password hashing, signed HTTP-only session cookies, a login status dashboard, and logout.

## Requirements

- Node.js 20.9 or newer
- PostgreSQL installed locally
- npm

## 1. Install dependencies

```bash
npm install
```

## 2. Create a PostgreSQL database

In pgAdmin, create a database named `login_test`. The app automatically creates the `users` table on the first registration/login request. You can also run `database/schema.sql` in pgAdmin's Query Tool.

## 3. Configure environment variables

Copy `.env.example` to `.env.local` and edit it:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/login_test
SESSION_SECRET=put-a-random-secret-of-at-least-32-characters-here
```

On Windows PowerShell, you can generate a random secret with:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Use the printed value for `SESSION_SECRET`. Do not commit `.env.local` to GitHub.

## 4. Run locally

```bash
npm run dev
```

Open http://localhost:3000, register a user, log out, and log back in.

## 5. Deploy to Render

Do not use your home computer's local PostgreSQL database for the public deployment. Create a managed PostgreSQL database in Render, then copy its **Internal Database URL** into the web service environment variables as `DATABASE_URL` (if the web service and database are in the same Render region). If using an external connection, use the External Database URL.

Create a random `SESSION_SECRET` using the command above and add it to the Render web service environment variables.

Create a Render Web Service connected to your GitHub repository:
- Build Command: `npm install && npm run build`
- Start Command: `npm start`

Set the environment variables:
- `DATABASE_URL` = Render PostgreSQL connection URL
- `SESSION_SECRET` = long random secret (32+ characters)

The app creates its `users` table automatically when first used.

## Security notes

- Passwords are hashed with bcrypt before they are stored.
- The session is stored in an HTTP-only, SameSite=Lax cookie.
- Never expose `DATABASE_URL` or `SESSION_SECRET` in frontend code or commit `.env.local`.
- This is a learning/demo app. Before public production use, add rate limiting, email verification, password reset, and monitoring.
