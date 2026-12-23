import { useState, type ReactNode } from "react";
import { useAccount } from "@/components/account/AccountProvider";
import { savePreferences, usePreferences, type Preferences } from "@/hooks/usePreferences";

export function useSettings() {
    const user = useAccount();
    const settings = usePreferences();
    const fa = settings.language === "fa";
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

export const field = "mt-2 block w-full min-w-0 rounded-xl border border-blue-100 bg-white px-3 py-2.5 text-sm font-normal text-slate-800 shadow-[0_1px_3px_rgba(30,64,120,0.04)] outline-none transition placeholder:text-slate-400 hover:border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-50 dark:border-[#344963] dark:bg-[#0d1b2d] dark:text-slate-100 dark:hover:border-[#526985] dark:focus:border-blue-400 dark:disabled:bg-[#17263b]";
export const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(37,99,235,0.2)] transition hover:-translate-y-0.5 hover:from-sky-600 hover:to-blue-800 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-[#111f33]";
export const secondary = "inline-flex items-center justify-center gap-2 rounded-xl border border-blue-100 bg-gradient-to-b from-white to-sky-50/70 px-3.5 py-2.5 text-sm font-medium text-blue-800 shadow-sm shadow-blue-900/[0.025] transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#344963] dark:from-[#1a2c43] dark:to-[#14243a] dark:text-blue-100 dark:hover:border-[#526985] dark:hover:from-[#203a58] dark:hover:to-[#1b304a]";
export const danger = "inline-flex items-center justify-center rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-medium text-rose-700 transition hover:border-rose-300 hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/30 dark:border-rose-500/30 dark:bg-[#17263b] dark:text-rose-300 dark:hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-50";

export function Panel({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
    return (
        <section className="group min-w-0 overflow-hidden rounded-2xl border border-blue-100/90 bg-white shadow-[0_6px_20px_rgba(30,64,120,0.045)] transition-shadow hover:shadow-[0_9px_26px_rgba(37,99,235,0.07)] dark:border-[#2d4562] dark:bg-[#111f33] dark:shadow-none">
            <div className="relative flex min-w-0 items-start gap-3 border-b border-blue-50 bg-gradient-to-r from-sky-50/80 via-white to-blue-50/50 px-4 py-3.5 dark:border-[#263b55] dark:from-[#172d47] dark:via-[#14243a] dark:to-[#172b44] sm:px-5">
                <span className="mt-0.5 h-8 w-1 shrink-0 rounded-full bg-gradient-to-b from-sky-400 to-blue-700 shadow-[0_0_8px_rgba(59,130,246,0.2)]" />
                <div className="min-w-0 flex-1">
                    <h2 className="text-[14px] font-bold tracking-tight text-slate-900 dark:text-slate-100">{title}</h2>
                    {description && <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400 sm:text-[13px]">{description}</p>}
                </div>
                <span aria-hidden="true" className="mt-1 size-2 shrink-0 rounded-full bg-sky-400/70 ring-4 ring-sky-100/70 dark:bg-sky-300/70 dark:ring-sky-400/10" />
            </div>
            <div className="space-y-2.5 p-3.5 sm:space-y-3 sm:p-4">{children}</div>
        </section>
    );
}

export function Row({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
    return (
        <div className="flex min-w-0 flex-col items-stretch justify-between gap-2.5 rounded-xl border border-blue-50 bg-gradient-to-r from-slate-50/80 to-white px-3 py-3 transition-all hover:border-blue-100 hover:from-sky-50/80 hover:to-white hover:shadow-[0_3px_12px_rgba(37,99,235,0.045)] dark:border-[#2b405a] dark:from-[#14243a] dark:to-[#101e31] dark:hover:border-[#426184] dark:hover:from-[#192f4b] dark:hover:to-[#14263d] sm:flex-row sm:items-center sm:gap-4 sm:px-3.5">
            <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
                {text && <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{text}</p>}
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
                className="h-6 w-11 shrink-0 rounded-full bg-slate-300 p-0.5 shadow-inner transition-colors aria-checked:bg-gradient-to-r aria-checked:from-sky-500 aria-checked:to-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 disabled:opacity-40 dark:bg-[#40536b] dark:focus-visible:ring-offset-[#111f33]">
                <span className={"block size-5 rounded-full bg-white shadow-sm transition-transform " + (checked ? "translate-x-5" : "")} />
            </button>
        </Row>
    );
}

export function Notice({ children }: { children: ReactNode }) {
    return <p role="status" aria-live="polite" className="rounded-xl border border-blue-100 bg-gradient-to-r from-sky-50 to-blue-50/80 px-3.5 py-2.5 text-sm text-blue-900 shadow-sm empty:hidden dark:border-blue-400/20 dark:from-blue-500/10 dark:to-sky-500/[0.06] dark:text-blue-100">{children}</p>;
}
