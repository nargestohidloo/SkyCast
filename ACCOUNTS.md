# SkyCast accounts

Use Node.js 24 and run `npm ci`. On a fresh checkout, create an untracked
`.env.local` with these variables.

```dotenv
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=replace-with-a-random-secret
```

Generate the secret once for each environment and keep it stable.

```sh
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

Run `npm run dev` and visit `/account`. Use `/account?mode=login` to sign
in again. Sign out from Settings. The dashboard also works for guests.

The first request to `/api/auth` initializes the SQLite schema in
`.skycast/accounts.sqlite`. Set `SKYCAST_DATA_DIR` to change the database
directory. For deployment, use the public HTTPS origin for `BETTER_AUTH_URL`
and a persistent writable volume outside the public directory. This setup
targets a single Node server. Back up the database before library upgrades.

The server stores accounts and sessions. Cities, history and preferences
are browser-local and keyed by account. Signing out leaves these browser
entries on the device. Theme applies to the whole browser. Email verification
and password recovery are not configured.
