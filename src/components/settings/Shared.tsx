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

export const field = "mt-2 block w-full min-w-0 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-sm font-normal text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-950/60 dark:text-slate-100 dark:hover:border-slate-600 dark:focus:border-blue-500 dark:focus:bg-slate-950 dark:disabled:bg-slate-800";
export const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 dark:hover:bg-blue-700 disabled:opacity-50";
export const secondary = "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 active:scale-[.98] disabled:opacity-50 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-700 dark:hover:text-white";
export const danger = "rounded-xl border border-rose-300 px-4 py-2.5 text-sm font-medium text-rose-700 transition hover:bg-rose-50 dark:border-rose-500/40 dark:text-rose-300 dark:hover:bg-rose-950/50 disabled:opacity-50";

export function Panel({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
    return (
        <section className="relative min-w-0 overflow-hidden rounded-[24px] border border-slate-200/80 bg-gradient-to-br from-white via-white to-slate-50/80 p-5 shadow-[0_8px_28px_rgba(15,35,70,0.045)] dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900/80 dark:shadow-none sm:p-6">
            <div className="mb-5 flex items-start gap-3">
                <span className="mt-0.5 h-7 w-1 shrink-0 rounded-full bg-gradient-to-b from-blue-500 to-sky-300 dark:from-blue-400 dark:to-cyan-400" />
                <div className="min-w-0"><h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100">{title}</h2>
                    {description && <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p>}</div>
            </div>
            <div className="space-y-3">{children}</div>
        </section>
    );
}

export function Row({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100/90 bg-slate-50/70 px-4 py-3.5 transition-colors hover:border-blue-100 hover:bg-blue-50/40 dark:border-slate-800/80 dark:bg-slate-800/35 dark:hover:border-slate-700 dark:hover:bg-slate-800/65">
            <div className="min-w-32 flex-1">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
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
                className="h-7 w-12 rounded-full bg-slate-300 p-1 transition-colors aria-checked:bg-blue-600 disabled:opacity-40 dark:bg-slate-700">
                <span className={`block size-5 rounded-full bg-white shadow-sm transition-transform ${checked ? "translate-x-5" : ""}`} />
            </button>
        </Row>
    );
}

export function Notice({ children }: { children: ReactNode }) {
    return <p role="status" className="rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-800 empty:hidden dark:bg-blue-500/10 dark:text-blue-200">{children}</p>;
}
