# SkyCast accounts

SkyCast supports optional email/password accounts powered by Better Auth and Neon PostgreSQL.

## Account features
- Email and password sign-up and sign-in.
- User profile with display name, username, phone number, and profile photo.
- Active session management and recent login history.
- Optional two-factor authentication with authenticator and backup codes.
- Account data and sessions persist in PostgreSQL across deployments.

## Local development
Set `DATABASE_URL` to a Neon pooled PostgreSQL connection string and `BETTER_AUTH_SECRET` to a high-entropy secret with at least 32 characters. For local development, Better Auth uses `http://localhost:3000`.

The application creates the Better Auth schema on first server initialization. Login history is stored in the `loginHistory` table.

## Deployment
Configure `DATABASE_URL` and `BETTER_AUTH_SECRET` as sensitive Vercel environment variables. Preview branches should use an isolated Neon branch. Production environment variables must only be added after the Preview sign-up, sign-in, session, and account-management flows have been verified.
