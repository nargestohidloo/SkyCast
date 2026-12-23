import { useState, type ReactNode } from "react";
import { useAccount } from "@/components/account/AccountProvider";
import { savePreferences, usePreferences, type Preferences } from "@/hooks/usePreferences";
import { useLocale } from "@/i18n/LocaleProvider";

export function useSettings() {
    const user = useAccount();
    const settings = usePreferences();
    const { locale } = useLocale();
    // The URL locale is the source of truth for the visible interface.
    const fa = locale === "fa";
    const t = (en: string, persian: string) => fa ? persian : en;
    const [notice, setNotice] = useState("");
    function change(patch: Partial<Preferences>) {
        try {
            savePreferences({ ...settings, ...patch }, user?.id);
            setNotice(patch.language === "fa" || (!patch.language && fa) ? "ذخیره شد" : "Saved on this browser");
        } catch {
            setNotice(t("Browser storage unavailable.", "ذخیره در مرورگر ممکن نیست."));
        }
    }
    return { user, settings, fa, t, change, notice, setNotice };
}

export const field = "mt-1.5 block w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-sky-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-[#344963] dark:bg-[#0d1b2d] dark:text-slate-100 dark:hover:border-[#526985] dark:focus:border-blue-400 dark:focus:bg-[#10223a]";
export const primary = "inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/15 transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-[#111f33]";
export const secondary = "inline-flex items-center justify-center gap-2 rounded-lg border border-sky-100 bg-sky-50 px-3.5 py-2.5 text-sm font-medium text-blue-800 transition hover:border-sky-200 hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#344963] dark:bg-[#1a2c43] dark:text-blue-100 dark:hover:border-[#526985] dark:hover:bg-[#203a58]";
export const danger = "inline-flex items-center justify-center gap-2 rounded-lg border border-rose-200 bg-white px-4 py-2.5 text-sm font-medium text-rose-700 transition hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/30 dark:border-rose-500/30 dark:bg-[#17263b] dark:text-rose-300 dark:hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-50";

export function Panel({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
    return (
        <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm shadow-slate-900/[0.025] dark:border-[#2d4562] dark:bg-[#111f33] dark:shadow-none">
            <div className="flex items-start gap-2.5 border-b border-slate-100 px-4 py-3.5 dark:border-[#263b55] sm:px-5 sm:py-4">
                <span className="mt-1 h-5 w-1 shrink-0 rounded-full bg-blue-500" />
                <div className="min-w-0">
                    <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">{title}</h2>
                    {description && <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p>}
                </div>
            </div>
            <div className="space-y-3.5 p-4 sm:p-5">{children}</div>
        </section>
    );
}

export function Row({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
    return (
        <div className="flex min-w-0 flex-col items-stretch justify-between gap-3 border-b border-slate-100 py-3.5 first:pt-1 last:border-0 last:pb-1 sm:flex-row sm:items-center sm:gap-4 dark:border-[#263b55]">
            <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
                {text && <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{text}</p>}
            </div>
            <div className="flex w-full min-w-0 flex-wrap items-center gap-2 sm:w-auto sm:justify-end [&>button:not([role=switch])]:w-full [&>select]:w-full sm:[&>button:not([role=switch])]:w-auto sm:[&>select]:w-40">{children}</div>
        </div>
    );
}

export function Toggle({ title, text, checked, onChange, disabled }: {
    title: string; text?: string; checked: boolean; onChange?: (checked: boolean) => void; disabled?: boolean;
}) {
    return (
        <Row title={title} text={text}>
            <button type="button" role="switch" aria-label={title} aria-checked={checked} disabled={disabled}
                onClick={() => onChange?.(!checked)} dir="ltr"
                className="h-6 w-11 shrink-0 rounded-full bg-slate-300 p-0.5 transition-colors aria-checked:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 disabled:opacity-40 dark:bg-[#40536b] dark:focus-visible:ring-offset-[#111f33]">
                <span className={"block size-5 rounded-full bg-white shadow-sm transition-transform " + (checked ? "translate-x-5" : "")} />
            </button>
        </Row>
    );
}

export function Notice({ children }: { children: ReactNode }) {
    return <p role="status" aria-live="polite" className="rounded-lg border border-sky-100 bg-sky-50 px-3 py-2.5 text-sm text-blue-800 empty:hidden dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-100">{children}</p>;
}
