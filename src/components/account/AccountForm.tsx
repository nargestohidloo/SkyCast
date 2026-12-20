"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CloudSun, Eye, EyeOff } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import ThemeSwitch from "@/components/layout/ThemeSwitch";
import LanguageToggle from "@/components/layout/LanguageToggle";
import AccountControls from "./AccountControls";
import { useAccount } from "./AccountProvider";
import { useLocale } from "@/i18n/LocaleProvider";

export default function AccountForm({ login }: { login: boolean }) {
    const user = useAccount();
    const { locale } = useLocale();
    const [challenge, setChallenge] = useState(false);
    const [backup, setBackup] = useState(false);
    const [visible, setVisible] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (busy) return;
        const values = new FormData(event.currentTarget);
        const name = String(values.get("name") ?? "").trim();
        const email = String(values.get("email")).trim();
        const password = String(values.get("password"));
        if (!login && !name) return setError("Enter your display name.");
        if (!login && password !== values.get("confirm")) return setError("Passwords don’t match.");
        setBusy(true);
        setError("");
        try {
            if (challenge) {
                const code = String(values.get("code")).trim();
                const verified = backup
                    ? await authClient.twoFactor.verifyBackupCode({ code })
                    : await authClient.twoFactor.verifyTotp({ code });
                if (!verified.error) return window.location.replace(`/${locale}/settings`);
                setError("Invalid or expired code. Try again or restart sign-in.");
                setBusy(false);
                return;
            }
            const result = login
                ? await authClient.signIn.email({ email, password })
                : await authClient.signUp.email({ name, email, password });
            if (result.data && "twoFactorRedirect" in result.data && result.data.twoFactorRedirect) {
                setChallenge(true);
                setBusy(false);
                return;
            }
            if (!result.error) {
                window.location.replace(`/${locale}/settings`);
                return;
            }
            if (result.error.status === 429) setError("Too many attempts. Please wait and try again.");
            else if (login) setError("Couldn’t sign in. Check your email and password.");
            else setError("Couldn’t create this account. Check your details or sign in if you already have an account.");
        } catch {
            setError("Couldn’t reach SkyCast. Check your connection and try again.");
        }
        setBusy(false);
    }

    return (
        <main className="mx-auto flex min-h-dvh max-w-5xl flex-col px-4 py-5 sm:px-8">
            <div className="mb-5 flex items-center justify-between">
                <Link href={`/${locale}`} className="flex items-center gap-2 text-sm"><ArrowLeft size={17} /> Back to SkyCast</Link>
                <div className="flex items-center gap-2"><LanguageToggle /><ThemeSwitch /></div>
            </div>
            <div className="my-auto grid overflow-hidden rounded-3xl bg-white shadow-xl shadow-blue-950/10 md:grid-cols-[.9fr_1.1fr]">
                <section className="relative isolate flex flex-col justify-between gap-6 bg-blue-950 p-6 text-white md:p-9">
                    <Image src="/images/mountain.png" alt="" fill sizes="(min-width:768px) 430px, 100vw" quality={100} className="-z-20 object-cover" />
                    <div className="absolute inset-0 -z-10 bg-linear-to-t from-blue-950/90 via-blue-900/20 to-blue-950/50" />
                    <div className="flex items-center gap-2 text-xl font-semibold"><CloudSun size={30} /> SkyCast</div>
                    <p className="hidden text-3xl font-semibold leading-tight md:block">Your weather,<br />city by city.</p>
                </section>
                <section className="p-6 sm:p-10">
                    {user ? (
                        <>
                            <h1 className="wrap-anywhere text-2xl font-semibold">Welcome, {user.name}</h1>
                            <AccountControls />
                            <Link href={`/${locale}/settings`} className="mt-5 block text-blue-600">Account settings</Link>
                        </>
                    ) : challenge ? (
                        <form onSubmit={submit} className="space-y-5">
                            <h1 className="text-2xl font-semibold">Two-step verification</h1>
                            <label className="block text-sm">{backup ? "Backup code" : "Authenticator code"}
                                <input name="code" key={String(backup)} autoComplete="one-time-code" required
                                    inputMode={backup ? "text" : "numeric"} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3" />
                            </label>
                            {error && <p role="alert">{error}</p>}
                            <button disabled={busy} className="block rounded-xl bg-blue-600 px-5 py-3 text-white">Verify</button>
                            <button type="button" className="text-sm text-blue-600" onClick={() => setBackup(!backup)}>
                                {backup ? "Use authenticator" : "Use a backup code"}
                            </button>
                        </form>
                    ) : (
                        <>
                            <h1 className="text-2xl font-semibold tracking-tight">{login ? "Welcome back" : "Create your account"}</h1>
                            <p className="mt-2 text-sm text-slate-500">{login ? "Sign in to SkyCast." : "Cities and preferences are saved on this browser."}</p>
                            <form onSubmit={submit} className="mt-6 space-y-4 text-sm [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-slate-200 [&_input]:bg-slate-50 [&_input]:p-3 [&_label]:block [&_label]:space-y-1.5">
                                {!login && <label><span>Display name</span><input name="name" autoComplete="name" required maxLength={40} /></label>}
                                <label><span>Email</span><input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
                                <div>
                                    <label htmlFor="password">Password</label>
                                    <div className="relative mt-1.5">
                                        <input id="password" name="password" type={visible ? "text" : "password"} required
                                            minLength={12} maxLength={128} autoComplete={login ? "current-password" : "new-password"} style={{ paddingRight: 48 }} />
                                        <button type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)}
                                            className="absolute inset-y-0 right-0 px-3 text-slate-500">
                                            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                    {!login && <p className="mt-1 text-xs text-slate-500">Use at least 12 characters.</p>}
                                </div>
                                {!login && <label><span>Confirm password</span><input name="confirm" type={visible ? "text" : "password"} autoComplete="new-password" required maxLength={128} /></label>}
                                {error && <p role="alert" className="rounded-lg bg-rose-50 p-3 text-rose-700">{error}</p>}
                                <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
                                    {busy ? "Please wait…" : login ? "Sign in" : "Create account"} <ArrowRight size={17} />
                                </button>
                            </form>
                            <p className="mt-5 text-center text-sm text-slate-600">
                                {login ? "New to SkyCast? " : "Already have an account? "}
                                <Link className="font-semibold text-blue-600" href={login ? `/${locale}/account` : `/${locale}/account?mode=login`}>
                                    {login ? "Create account" : "Sign in"}
                                </Link>
                            </p>
                        </>
                    )}
                </section>
            </div>
        </main>
    );
}
