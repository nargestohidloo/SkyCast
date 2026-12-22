"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "@/i18n/LocaleProvider";

export default function LanguageToggle() {
    const { locale } = useLocale();
    const pathname = usePathname();
    const router = useRouter();
    const nextLocale = locale === "en" ? "fa" : "en";
    const nextPath = pathname.replace(/^\/(en|fa)(?=\/|$)/, `/${nextLocale}`);

    function switchLanguage() {
        const query = window.location.search;
        router.push(`${nextPath || `/${nextLocale}`}${query}`);
    }

    return (
        <button
            type="button"
            onClick={switchLanguage}
            aria-label={locale === "en" ? "Switch to Persian" : "تغییر زبان به انگلیسی"}
            className="shrink-0 rounded-lg border border-blue-100 px-2.5 py-2 text-xs font-semibold text-blue-800 transition hover:bg-blue-50 sm:px-3"
        >
            {locale === "en" ? "فارسی" : "English"}
        </button>
    );
}
