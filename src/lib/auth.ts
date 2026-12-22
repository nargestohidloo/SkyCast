import "server-only";

import { Pool } from "pg";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { twoFactor, username } from "better-auth/plugins";
import { getMigrations } from "better-auth/db/migration";

const validateAccount = createAuthMiddleware(async ctx => {
    if (ctx.path === "/delete-user" && !ctx.body?.password) {
        throw new APIError("BAD_REQUEST", { message: "Password required." });
    }
    if (ctx.path !== "/update-user" && ctx.path !== "/sign-up/email") return;
    const { phone, name, image } = ctx.body;
    if (phone && (typeof phone !== "string" || !/^\+?[0-9]{7,15}$/.test(phone))) {
        throw new APIError("BAD_REQUEST", { message: "Enter a valid phone number." });
    }
    if (name !== undefined && (typeof name !== "string" || !name.trim() || name.length > 40)) {
        throw new APIError("BAD_REQUEST", { message: "Use a name of up to 40 characters." });
    }
    if (image && (typeof image !== "string" || image.length > 100000 || !/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+=*$/.test(image))) {
        throw new APIError("BAD_REQUEST", { message: "Invalid profile photo." });
    }
});

let database: Pool | undefined;

function getDatabase() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
        throw new Error("DATABASE_URL must be configured before account features can be used.");
    }

    database ??= new Pool({
        connectionString,
        max: 5,
        idleTimeoutMillis: 10_000,
        connectionTimeoutMillis: 10_000,
        allowExitOnIdle: true,
    });

    return database;
}

async function initialize() {
    const secret = process.env.BETTER_AUTH_SECRET;
    if (!secret || secret.length < 32) {
        throw new Error("BETTER_AUTH_SECRET must be configured with at least 32 characters.");
    }

    const pool = getDatabase();
    const auth = betterAuth({
        appName: "SkyCast",
        baseURL: process.env.NODE_ENV === "production"
            ? {
                allowedHosts: ["sky-cast-*.vercel.app"],
                protocol: "https",
                fallback: "https://sky-cast-me-192a.vercel.app",
            }
            : "http://localhost:3000",
        database: pool,
        secret,
        plugins: [username(), twoFactor({ issuer: "SkyCast" })],
        user: {
            additionalFields: { phone: { type: "string", required: false } },
            changeEmail: { enabled: false },
            deleteUser: { enabled: true },
        },
        hooks: {
            before: validateAccount,
            after: createAuthMiddleware(async ctx => {
                const login = ctx.context.newSession;
                if (!login || !/^\/(sign-in\/|sign-up\/|two-factor\/verify-)/.test(ctx.path)) return;
                if (ctx.path.startsWith("/sign-in/") && login.user.twoFactorEnabled) return;
                if (ctx.path.startsWith("/two-factor/") && ctx.context.session) return;

                await pool.query(
                    'INSERT INTO "loginHistory" ("userId", device, "signedIn") VALUES ($1, $2, $3)',
                    [login.user.id, (login.session.userAgent || "").slice(0, 300), Date.now()]
                );
                await pool.query(
                    'DELETE FROM "loginHistory" WHERE "userId" = $1 AND id NOT IN (SELECT id FROM "loginHistory" WHERE "userId" = $1 ORDER BY id DESC LIMIT 20)',
                    [login.user.id]
                );
            }),
        },
        emailAndPassword: { enabled: true, minPasswordLength: 12, maxPasswordLength: 128 },
        rateLimit: { enabled: true, storage: "database" },
    });

    const schema = await getMigrations(auth.options);
    await schema.runMigrations();

    await pool.query(
        'CREATE TABLE IF NOT EXISTS "loginHistory" (id BIGSERIAL PRIMARY KEY, "userId" TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE, device TEXT NOT NULL, "signedIn" BIGINT NOT NULL)'
    );
    await pool.query('CREATE INDEX IF NOT EXISTS "loginByUser" ON "loginHistory" ("userId", id)');

    return {
        ...auth,
        historyFor: async (userId: string) => {
            const result = await pool.query(
                'SELECT device, "signedIn"::double precision AS "signedIn" FROM "loginHistory" WHERE "userId" = $1 ORDER BY id DESC LIMIT 20',
                [userId]
            );
            return result.rows;
        },
    };
}

let connection: ReturnType<typeof initialize> | undefined;

export function getAuth() {
    connection ??= initialize().catch(error => {
        connection = undefined;
        throw error;
    });
    return connection;
}
