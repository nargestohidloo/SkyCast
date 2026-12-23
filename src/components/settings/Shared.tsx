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

export const field = "mt-2 block w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-50 dark:border-[#344963] dark:bg-[#0d1b2d] dark:text-slate-100 dark:hover:border-[#526985] dark:focus:border-blue-400 dark:disabled:bg-[#17263b]";
export const primary = "inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-[#111f33]";
export const secondary = "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#344963] dark:bg-[#17263b] dark:text-slate-200 dark:hover:border-[#526985] dark:hover:bg-[#20334d] dark:hover:text-white";
export const danger = "inline-flex items-center justify-center rounded-lg border border-rose-200 bg-white px-4 py-2.5 text-sm font-medium text-rose-700 transition hover:border-rose-300 hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/30 dark:border-rose-500/30 dark:bg-[#17263b] dark:text-rose-300 dark:hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-50";

export function Panel({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
    return (
        <section className="min-w-0 rounded-2xl border border-blue-100/80 bg-white p-4 shadow-[0_2px_12px_rgba(30,64,175,0.035)] dark:border-[#2d4058] dark:bg-[#111f33] dark:shadow-none sm:p-5">
            <div className="mb-4 border-b border-blue-100/70 pb-3 dark:border-[#293c54] sm:mb-5 sm:pb-4">
                <h2 className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-slate-100">{title}</h2>
                {description && <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400 sm:text-sm">{description}</p>}
            </div>
            <div className="space-y-2.5">{children}</div>
        </section>
    );
}

export function Row({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
    return (
        <div className="flex min-w-0 flex-col items-stretch justify-between gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/45 px-3 py-3 transition-colors hover:border-blue-200 hover:bg-blue-50/35 dark:border-[#2d4058] dark:bg-[#0d1b2d]/35 dark:hover:border-[#405c7e] dark:hover:bg-[#17283e] sm:flex-row sm:items-center sm:gap-4 sm:px-3.5">
            <div className="min-w-0 flex-1">
                <h3 className="text-sm font-medium text-slate-800 dark:text-slate-100">{title}</h3>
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
                className="h-6 w-11 shrink-0 rounded-full bg-slate-300 p-0.5 transition-colors aria-checked:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 disabled:opacity-40 dark:bg-[#40536b] dark:focus-visible:ring-offset-[#111f33]">
                <span className={"block size-5 rounded-full bg-white shadow-sm transition-transform " + (checked ? "translate-x-5" : "")} />
            </button>
        </Row>
    );
}

export function Notice({ children }: { children: ReactNode }) {
    return <p role="status" aria-live="polite" className="rounded-lg border border-blue-100 bg-blue-50/70 px-3.5 py-2.5 text-sm text-blue-800 empty:hidden dark:border-blue-400/15 dark:bg-blue-500/10 dark:text-blue-100">{children}</p>;
}
