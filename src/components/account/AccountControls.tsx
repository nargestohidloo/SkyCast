"use client";

import { usePreferences } from "@/hooks/usePreferences";
import Link from "next/link";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useAccount } from "./AccountProvider";

export default function AccountControls() {
    const user = useAccount();
    const fa = usePreferences().language === "fa";
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(false);

    async function signOut() {
        setBusy(true);
        try {
            const result = await authClient.signOut();
            if (result.error) throw new Error();
            window.location.replace("/");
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
                        <LogOut size={15} /> {busy ? "…" : fa ? "خروج از حساب" : "Sign out"}
                    </button>
                    {error && <p role="alert">Couldn’t sign out. Please try again.</p>}
                </>
            ) : (
                <>
                    <Link href="/account" className="rounded-xl bg-blue-600 px-4 py-2 font-medium text-white">{fa ? "ساخت حساب" : "Create account"}</Link>
                    <Link href="/account?mode=login" className="font-medium text-blue-600">{fa ? "ورود" : "Sign in"}</Link>
                </>
            )}
        </div>
    );
}
