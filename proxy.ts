import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "./src/i18n/routing";

export function proxy(request: NextRequest) {
    const pathname = request.nextUrl.pathname;
    const firstSegment = pathname.split("/")[1];

    if (
        firstSegment === "api" ||
        pathname.startsWith("/_next/") ||
        pathname === "/robots.txt" ||
        pathname === "/favicon.ico" ||
        /\.[^/]+$/.test(pathname)
    ) {
        return NextResponse.next();
    }

    if (locales.some(locale => locale === firstSegment)) {
        const requestHeaders = new Headers(request.headers);
        requestHeaders.set("x-skycast-locale", firstSegment);
        return NextResponse.next({ request: { headers: requestHeaders } });
    }

    const savedLocale = request.cookies.get("skycast.locale")?.value;
    const redirectLocale = locales.find(locale => locale === savedLocale) ?? defaultLocale;
    const url = request.nextUrl.clone();
    url.pathname = `/${redirectLocale}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
}

export const config = {
    matcher: ["/:path*"],
};
