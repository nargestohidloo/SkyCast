# SkyCast account features

Account registration and sign-in are intentionally not part of the current
guest-first version of SkyCast.

The weather dashboard, city search, maps, reports, themes, language settings,
favorites, and local preferences do not require an account or a database.
User preferences and saved places are stored in the browser.

If cross-device synchronization or user accounts become useful in the future,
authentication should be reintroduced together with a persistent database.
Do not enable the existing SQLite-based Better Auth implementation on Vercel:
its filesystem is ephemeral and cannot safely persist account or session data.

For the current version, no authentication secrets, database URL, or account
environment variables are required.
