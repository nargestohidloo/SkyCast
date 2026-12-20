import { getAuth } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
    const auth = await getAuth();
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) return new Response(null, { status: 401 });
    return Response.json(auth.historyFor(session.user.id), { headers: { "Cache-Control": "private, no-store" } });
}
