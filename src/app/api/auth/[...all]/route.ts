import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export const runtime = "nodejs";

async function handle(request: Request) {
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
