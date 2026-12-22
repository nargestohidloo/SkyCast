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

export const field = "mt-2 block w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal text-slate-800 outline-blue-500 transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 disabled:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:disabled:bg-slate-800";
export const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 dark:hover:bg-blue-500 disabled:opacity-50";
export const secondary = "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500/40 dark:hover:bg-blue-500/10 dark:hover:text-blue-300";
export const danger = "rounded-xl border border-rose-300 px-4 py-2.5 text-sm font-medium text-rose-700 transition hover:bg-rose-50 dark:border-rose-500/40 dark:text-rose-300 dark:hover:bg-rose-500/15 disabled:opacity-50";

export function Panel({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
    return (
        <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/30 dark:border-transparent dark:bg-slate-900 dark:shadow-none sm:p-6">
            <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">{title}</h2>
            {description && <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p>}
            <div className="mt-5 space-y-4">{children}</div>
        </section>
    );
}

export function Row({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 first:border-0 first:pt-0 dark:border-slate-800">
            <div className="min-w-32 flex-1">
                <h3 className="text-sm font-medium text-slate-800 dark:text-slate-200">{title}</h3>
                {text && <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{text}</p>}
            </div>
            {children}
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
                className="h-6 w-11 rounded-full bg-slate-300 p-1 transition aria-checked:bg-blue-600 disabled:opacity-40 dark:bg-slate-700">
                <span className={`block size-4 rounded-full bg-white shadow-sm transition-transform ${checked ? "translate-x-5" : ""}`} />
            </button>
        </Row>
    );
}

export function Notice({ children }: { children: ReactNode }) {
    return <p role="status" className="rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-800 empty:hidden dark:bg-blue-500/10 dark:text-blue-200">{children}</p>;
}
