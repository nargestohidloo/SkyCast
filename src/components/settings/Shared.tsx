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

export const field = "mt-2 block w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal text-slate-800 outline-blue-500 disabled:bg-slate-50";
export const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50";
export const secondary = "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium hover:bg-slate-50 disabled:opacity-50";
export const danger = "rounded-xl border border-rose-300 px-4 py-2.5 text-sm font-medium text-rose-700 hover:bg-rose-50 dark:text-rose-300 disabled:opacity-50";

export function Panel({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
    return (
        <section className="min-w-0 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            {description && <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>}
            <div className="mt-5 space-y-4">{children}</div>
        </section>
    );
}

export function Row({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 first:border-0 first:pt-0">
            <div className="min-w-32 flex-1">
                <h3 className="text-sm font-medium">{title}</h3>
                {text && <p className="mt-1 text-xs leading-5 text-slate-500">{text}</p>}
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
                className="h-6 w-11 rounded-full bg-slate-300 p-1 transition aria-checked:bg-blue-600 disabled:opacity-40">
                <span className={`block size-4 rounded-full bg-[#fff] shadow-sm transition-transform ${checked ? "translate-x-5" : ""}`} />
            </button>
        </Row>
    );
}

export function Notice({ children }: { children: ReactNode }) {
    return <p role="status" className="rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-800 empty:hidden">{children}</p>;
}
