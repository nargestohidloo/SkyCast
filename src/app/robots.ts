import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: [
                "/account",
                "/settings",
                "/en/account",
                "/fa/account",
                "/en/settings",
                "/fa/settings",
                "/api/",
            ],
        },
    };
}
