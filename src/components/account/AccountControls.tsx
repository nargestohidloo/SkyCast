"use client";

import Link from "next/link";
import { useState } from "react";
import { LogOut, Mail } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useAccount } from "./AccountProvider";
import { useLocale } from "@/i18n/LocaleProvider";

export default function AccountControls() {
    const user = useAccount();
    const { locale, t } = useLocale();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(false);

    async function signOut() {
        setBusy(true);
        setError(false);
        try {
            const result = await authClient.signOut();
            if (result.error) throw new Error();
            window.location.replace(`/${locale}`);
        } catch {
            setError(true);
            setBusy(false);
        }
    }

    return (
        <div className="space-y-3">
            {user ? (
                <>
                    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-4 dark:border-[#344963] dark:bg-[#14243a]">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-blue-600 shadow-sm dark:bg-[#263b57] dark:text-blue-300">
                            <Mail size={18} />
                        </span>
                        <div className="min-w-0">
                            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{t("email")}</p>
                            <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{user.email}</p>
                        </div>
                    </div>
                    {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{t("signOutFailed")}</p>}
                    <button disabled={busy} onClick={signOut} className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-60 dark:border-[#344963] dark:text-slate-300 dark:hover:border-rose-400/30 dark:hover:bg-rose-400/10 dark:hover:text-rose-200">
                        {busy ? <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> : <LogOut size={16} />}
                        {busy ? "…" : t("signOut")}
                    </button>
                </>
            ) : (
                <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
                    <Link href={`/${locale}/account`} className="inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-center font-medium text-white sm:w-auto">{t("createAccount")}</Link>
                    <Link href={`/${locale}/account?mode=login`} className="inline-flex w-full items-center justify-center py-2 text-center font-medium text-blue-600 sm:w-auto">{t("signIn")}</Link>
                </div>
            )}
        </div>
    );
}
