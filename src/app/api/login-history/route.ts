import { getAuth } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
    if (process.env.VERCEL === "1" || !process.env.BETTER_AUTH_SECRET || !process.env.BETTER_AUTH_URL) {
        return Response.json(
            { message: "Login history is unavailable until persistent account storage is configured." },
            { status: 503, headers: { "Cache-Control": "no-store" } }
        );
    }

    try {
        const auth = await getAuth();
        const session = await auth.api.getSession({ headers: request.headers });
        if (!session) return new Response(null, { status: 401 });
        return Response.json(auth.historyFor(session.user.id), {
            headers: { "Cache-Control": "private, no-store" },
        });
    } catch {
        return Response.json(
            { message: "Login history is temporarily unavailable." },
            { status: 503, headers: { "Cache-Control": "no-store" } }
        );
    }
}
