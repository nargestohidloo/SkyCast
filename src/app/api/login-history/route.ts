import { getAuth } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
    try {
        const auth = await getAuth();
        const session = await auth.api.getSession({ headers: request.headers });
        if (!session) return new Response(null, { status: 401 });
        return Response.json(await auth.historyFor(session.user.id), {
            headers: { "Cache-Control": "private, no-store" },
        });
    } catch (error) {
        console.error("SkyCast login history request failed:", error);
        return Response.json(
            { message: "Login history is temporarily unavailable." },
            { status: 503, headers: { "Cache-Control": "no-store" } }
        );
    }
}
