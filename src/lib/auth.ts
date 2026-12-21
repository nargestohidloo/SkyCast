import "server-only";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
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

async function initialize() {
    const secret = process.env.BETTER_AUTH_SECRET;
    const baseURL = process.env.BETTER_AUTH_URL;

    if (!secret || secret.length < 32) {
        throw new Error("BETTER_AUTH_SECRET must be configured with at least 32 characters.");
    }

    if (process.env.NODE_ENV === "production") {
        if (!baseURL) throw new Error("BETTER_AUTH_URL must be configured in production.");
        if (new URL(baseURL).protocol !== "https:") {
            throw new Error("BETTER_AUTH_URL must use HTTPS in production.");
        }
    }

    if (process.env.VERCEL === "1") {
        throw new Error("SkyCast account storage currently requires a persistent Node.js server and is not compatible with Vercel's ephemeral filesystem. Migrate accounts to a managed database before enabling authentication on Vercel.");
    }

    const directory = process.env.SKYCAST_DATA_DIR || join(process.cwd(), ".skycast");
    mkdirSync(directory, { recursive: true });
    const database = new DatabaseSync(join(directory, "accounts.sqlite"));
    database.exec("PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");

    const auth = betterAuth({
        appName: "SkyCast",
        database,
        baseURL,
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
                database.prepare("INSERT INTO loginHistory (userId, device, signedIn) VALUES (?, ?, ?)")
                    .run(login.user.id, (login.session.userAgent || "").slice(0, 300), Date.now());
                database.prepare("DELETE FROM loginHistory WHERE userId = ? AND id NOT IN (SELECT id FROM loginHistory WHERE userId = ? ORDER BY id DESC LIMIT 20)")
                    .run(login.user.id, login.user.id);
            }),
        },
        emailAndPassword: { enabled: true, minPasswordLength: 12, maxPasswordLength: 128 },
        rateLimit: {
            enabled: true, storage: "database",
        },
    });

    const schema = await getMigrations(auth.options);
    await schema.runMigrations();
    database.exec(`CREATE TABLE IF NOT EXISTS loginHistory (
        id INTEGER PRIMARY KEY,
        userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
        device TEXT NOT NULL,
        signedIn INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS loginByUser ON loginHistory(userId, id);`);
    return {
        ...auth,
        historyFor: (userId: string) => database.prepare(
            "SELECT device, signedIn FROM loginHistory WHERE userId = ? ORDER BY id DESC LIMIT 20"
        ).all(userId),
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
