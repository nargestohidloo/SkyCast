"use client";

import { usePreferences } from "@/hooks/usePreferences";
import Link from "next/link";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useAccount } from "./AccountProvider";
import { useLocale } from "@/i18n/LocaleProvider";

export default function AccountControls() {
    const user = useAccount();
    const { locale, t } = useLocale();
    const fa = locale === "fa";
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(false);

    async function signOut() {
        setBusy(true);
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
        <div className="mx-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 py-4 text-sm">
            {user ? (
                <>
                    <span className="min-w-0 truncate text-slate-600">{user.email}</span>
                    <button disabled={busy} onClick={signOut} className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2">
                        <LogOut size={15} /> {busy ? "…" : t("signOut")}
                    </button>
                    {error && <p role="alert">{t("signOutFailed")}</p>}
                </>
            ) : (
                <>
                    <Link href={`/${locale}/account`} className="rounded-xl bg-blue-600 px-4 py-2 font-medium text-white">{t("createAccount")}</Link>
                    <Link href={`/${locale}/account?mode=login`} className="font-medium text-blue-600">{t("signIn")}</Link>
                </>
            )}
        </div>
    );
}
