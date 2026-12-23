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

export const field = "mt-2 block w-full min-w-0 rounded-lg border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 px-3 py-2.5 text-sm font-normal text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)] outline-none transition placeholder:text-slate-400 hover:border-sky-300 focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10 disabled:cursor-not-allowed disabled:bg-slate-50 dark:border-[#344963] dark:bg-[#0d1b2d] dark:text-slate-100 dark:hover:border-[#526985] dark:focus:border-blue-400 dark:disabled:bg-[#17263b]";
export const primary = "inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 hover:shadow-md hover:shadow-blue-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-[#111f33]";
export const secondary = "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-gradient-to-b from-white to-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm shadow-slate-900/[0.03] transition hover:-translate-y-0.5 hover:border-sky-200 hover:bg-sky-50 hover:text-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#344963] dark:bg-[#17263b] dark:text-slate-200 dark:hover:border-[#526985] dark:hover:bg-[#20334d] dark:hover:text-white";
export const danger = "inline-flex items-center justify-center rounded-lg border border-rose-200 bg-white px-4 py-2.5 text-sm font-medium text-rose-700 transition hover:border-rose-300 hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/30 dark:border-rose-500/30 dark:bg-[#17263b] dark:text-rose-300 dark:hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-50";

export function Panel({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
    return (
        <section className="min-w-0 overflow-hidden rounded-2xl border border-sky-100 bg-white p-4 shadow-[0_8px_24px_rgba(30,64,175,0.055)] dark:border-[#30435e] dark:bg-[#111f33] dark:shadow-none sm:p-5">
            <div className="relative mb-4 border-b border-sky-100/80 pb-3 before:absolute before:-bottom-px before:start-0 before:h-0.5 before:w-12 before:rounded-full before:bg-gradient-to-r before:from-sky-500 before:to-indigo-500 dark:border-[#293c54] sm:mb-5 sm:pb-4">
                <h2 className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-slate-100">{title}</h2>
                {description && <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400 sm:text-sm">{description}</p>}
            </div>
            <div className="space-y-2.5">{children}</div>
        </section>
    );
}

export function Row({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
    return (
        <div className="flex min-w-0 flex-col items-stretch justify-between gap-2.5 rounded-xl border border-slate-200/80 bg-gradient-to-r from-slate-50/90 to-white px-3 py-3 shadow-[0_1px_3px_rgba(15,23,42,0.025)] transition-all hover:-translate-y-px hover:border-sky-200 hover:from-sky-50/70 hover:to-white hover:shadow-sm dark:border-[#30435e] dark:from-[#14243a] dark:to-[#101e31] dark:hover:border-[#476487] dark:hover:from-[#172b45] dark:hover:to-[#13243a] sm:flex-row sm:items-center sm:gap-4 sm:px-3.5">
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
                className="h-6 w-11 shrink-0 rounded-full bg-slate-300 p-0.5 shadow-inner transition-colors aria-checked:bg-gradient-to-r aria-checked:from-sky-500 aria-checked:to-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 disabled:opacity-40 dark:bg-[#40536b] dark:focus-visible:ring-offset-[#111f33]">
                <span className={"block size-5 rounded-full bg-white shadow-sm transition-transform " + (checked ? "translate-x-5" : "")} />
            </button>
        </Row>
    );
}

export function Notice({ children }: { children: ReactNode }) {
    return <p role="status" aria-live="polite" className="rounded-xl border border-sky-200/80 bg-gradient-to-r from-sky-50 to-indigo-50/70 px-3.5 py-2.5 text-sm text-sky-900 shadow-sm empty:hidden dark:border-sky-400/20 dark:from-sky-500/10 dark:to-indigo-500/10 dark:text-sky-100">{children}</p>;
}
