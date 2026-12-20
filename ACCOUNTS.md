# SkyCast accounts

## Local development

Use Node.js 24 and run `npm ci`. Copy `.env.example` to `.env.local` and
replace `BETTER_AUTH_SECRET` with a unique random value of at least 32
characters. Generate one with:

```sh
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

Set `BETTER_AUTH_URL=http://localhost:3000` locally. Keep the secret stable
for the lifetime of the environment; changing it invalidates existing sessions.

Run `npm run dev` and visit `/account`. Use `/account?mode=login` to sign
in again. Sign out from Settings. The dashboard also works for guests.

## Account storage and deployment

The first request to `/api/auth` initializes the SQLite schema in
`.skycast/accounts.sqlite`. Set `SKYCAST_DATA_DIR` to change the database
directory. This implementation uses Node.js `node:sqlite`, a persistent
writable filesystem, and a single Node.js server process. Back up the database
before library upgrades.

**Do not enable account authentication on Vercel or another ephemeral/serverless
filesystem with this SQLite adapter.** The current adapter intentionally rejects
Vercel runtime requests rather than silently writing account/session data to
non-persistent storage. Before enabling authentication on Vercel, migrate the
Better Auth adapter and login-history table to a managed persistent database,
then configure its connection secrets in the deployment environment. No
database provider has been selected or provisioned yet, so no migration has
been performed.

For a production Node.js server, set `BETTER_AUTH_URL` to the public HTTPS
origin, use a unique `BETTER_AUTH_SECRET`, and mount `SKYCAST_DATA_DIR` on
persistent storage that is not publicly served.

## Current account limitations

The server stores accounts and sessions. Cities, history and preferences are
browser-local and keyed by account. Signing out leaves these browser entries
on the device. Theme applies to the whole browser.

Email verification and password recovery are not configured. Email changes are
disabled until a mail provider and a verified change-email flow are configured.
Do not enable either flow without implementing and testing its email delivery.
