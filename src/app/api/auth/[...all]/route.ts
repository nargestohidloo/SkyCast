import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export const runtime = "nodejs";

async function handle(request: Request) {
    // Vercel deployments currently have no persistent database configured.
    // Keep public weather pages available as a guest instead of letting the
    // unsupported SQLite adapter crash the entire app during session lookup.
    if (process.env.VERCEL === "1" || !process.env.BETTER_AUTH_SECRET || !process.env.BETTER_AUTH_URL) {
        const pathname = new URL(request.url).pathname;

        if (request.method === "GET" && pathname.endsWith("/get-session")) {
            return NextResponse.json(null, {
                headers: { "Cache-Control": "no-store" },
            });
        }

        return NextResponse.json(
            { message: "Account features are unavailable in this deployment until persistent database storage is configured." },
            {
                status: 503,
                headers: { "Cache-Control": "no-store" },
            }
        );
    }

    try {
        const auth = await getAuth();
        return await auth.handler(request);
    } catch (error) {
        console.error("SkyCast authentication request failed:", error);
        return NextResponse.json(
            { message: "Authentication service is temporarily unavailable." },
            { status: 503, headers: { "Cache-Control": "no-store" } }
        );
    }
}

export { handle as GET, handle as POST };
