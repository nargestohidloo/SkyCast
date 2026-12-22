"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Check, Globe2 } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";

export default function LanguageToggle() {
    const { locale } = useLocale();
    const pathname = usePathname();
    const router = useRouter();
    const [open, setOpen] = useState(false);

    function selectLanguage(nextLocale: "en" | "fa") {
        if (nextLocale === locale) {
            setOpen(false);
            return;
        }

        const nextPath = pathname.replace(/^\\/(en|fa)(?=\\/|$)/, `/${nextLocale}`);
        router.push(`${nextPath || `/${nextLocale}`}${window.location.search}`);
        setOpen(false);
    }

    return (
        <div className="relative shrink-0">
            <button
                type="button"
                onClick={() => setOpen(value => !value)}
                aria-label={locale === "en" ? "Choose language" : "انتخاب زبان"}
                aria-haspopup="menu"
                aria-expanded={open}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
                <Globe2 size={16} className="text-slate-500 dark:text-slate-400" />
                <span>{locale === "en" ? "Language" : "زبان"}</span>
            </button>

            {open && (
                <div
                    role="menu"
                    aria-label={locale === "en" ? "Select language" : "انتخاب زبان"}
                    className="absolute end-0 top-full z-50 mt-2 min-w-36 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900"
                >
                    <button
                        type="button"
                        role="menuitemradio"
                        aria-checked={locale === "en"}
                        onClick={() => selectLanguage("en")}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                        English
                        {locale === "en" && <Check size={15} className="text-blue-600 dark:text-blue-400" />}
                    </button>
                    <button
                        type="button"
                        role="menuitemradio"
                        aria-checked={locale === "fa"}
                        onClick={() => selectLanguage("fa")}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                        فارسی
                        {locale === "fa" && <Check size={15} className="text-blue-600 dark:text-blue-400" />}
                    </button>
                </div>
            )}
        </div>
    );
}
