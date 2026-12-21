"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useAccount } from "@/components/account/AccountProvider";
import { readPreferences, savePreferences } from "@/hooks/usePreferences";
import type { Locale } from "./routing";
import { getMessages, type MessageKey } from "./messages";

type LocaleContextValue = {
    locale: Locale;
    dir: "ltr" | "rtl";
    t: (key: MessageKey) => string;
    text: (english: string, persian: string) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export default function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
    const dir: "ltr" | "rtl" = locale === "fa" ? "rtl" : "ltr";
    const messages = getMessages(locale);
    const user = useAccount();
    const t = useCallback((key: MessageKey) => messages[key], [messages]);
    const text = useCallback((english: string, persian: string) => locale === "fa" ? persian : english, [locale]);
    const value = useMemo(() => ({ locale, dir, t, text }), [locale, dir, t, text]);

    useEffect(() => {
        document.documentElement.lang = locale;
        document.documentElement.dir = dir;
        document.cookie = `skycast.locale=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;

        try {
            const preferences = readPreferences(user?.id);
            if (preferences.language !== locale) {
                savePreferences({ ...preferences, language: locale }, user?.id);
            }
        } catch {
            // The URL remains the source of truth if browser storage is unavailable.
        }
    }, [locale, dir, user?.id]);

    return (
        <LocaleContext.Provider value={value}>
            <div lang={locale} dir={dir} className="contents">{children}</div>
        </LocaleContext.Provider>
    );
}

export function useLocale() {
    const context = useContext(LocaleContext);
    if (!context) throw new Error("useLocale must be used inside LocaleProvider.");
    return context;
}
