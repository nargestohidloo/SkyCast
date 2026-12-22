"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CloudSun, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import ThemeSwitch from "@/components/layout/ThemeSwitch";
import LanguageToggle from "@/components/layout/LanguageToggle";
import AccountControls from "./AccountControls";
import { useAccount } from "./AccountProvider";
import { useLocale } from "@/i18n/LocaleProvider";

export default function AccountForm({ login }: { login: boolean }) {
    const user = useAccount();
    const { locale, dir, t } = useLocale();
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
        if (!login && !name) return setError(t("enterDisplayName"));
        if (!login && password !== values.get("confirm")) return setError(t("passwordsDoNotMatch"));
        setBusy(true);
        setError("");
        try {
            if (challenge) {
                const code = String(values.get("code")).trim();
                const verified = backup
                    ? await authClient.twoFactor.verifyBackupCode({ code })
                    : await authClient.twoFactor.verifyTotp({ code });
                if (!verified.error) return window.location.replace(`/${locale}/settings`);
                setError(t("invalidOrExpiredCode"));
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
            if (result.error.status === 429) setError(t("tooManyAttempts"));
            else if (login) setError(t("signInFailed"));
            else setError(t("accountCreationFailed"));
        } catch {
            setError(t("connectionFailed"));
        }
        setBusy(false);
    }

    return (
        <main dir={dir} lang={locale} className="mx-auto flex min-h-dvh max-w-5xl flex-col px-4 py-5 sm:px-8">
            <div className="mb-5 flex items-center justify-between">
                <Link href={`/${locale}`} className="flex items-center gap-2 text-sm"><ArrowLeft className="rtl:rotate-180" size={17} /> {t("backToSkyCast")}</Link>
                <div className="flex items-center gap-2"><LanguageToggle /><ThemeSwitch /></div>
            </div>
            <div className="my-auto grid overflow-hidden rounded-3xl bg-white shadow-xl shadow-blue-950/10 md:grid-cols-[.9fr_1.1fr]">
                <section className="relative isolate flex flex-col justify-between gap-6 bg-linear-to-br from-[#f8fbff] via-[#f2f7ff] to-[#edf4ff] p-6 text-[#31577f] dark:from-[#1b2b42] dark:via-[#1a304b] dark:to-[#17263b] dark:text-[#e6efff] md:bg-[url(/images/secondmountain.png)] md:bg-cover md:bg-center md:p-9 md:text-white">
                    <div className="absolute inset-0 -z-10 bg-transparent md:bg-linear-to-t md:from-blue-950/90 md:via-blue-900/20 md:to-blue-950/50" />
                    <div className="flex items-center gap-2 text-xl font-semibold"><CloudSun size={30} /> SkyCast</div>
                    <p className="hidden text-3xl font-semibold leading-tight md:block">{t("yourWeatherCityByCity")}</p>
                </section>
                <section className="p-6 sm:p-10">
                    {user ? (
                        <>
                            <h1 className="wrap-anywhere text-2xl font-semibold">{t("welcome")}, {user.name}</h1>
                            <AccountControls />
                            <Link href={`/${locale}/settings`} className="mt-5 block text-blue-600">{t("accountSettings")}</Link>
                        </>
                    ) : challenge ? (
                        <form onSubmit={submit} className="space-y-5">
                            <h1 className="text-2xl font-semibold">{t("twoStepVerification")}</h1>
                            <label className="block text-sm">{backup ? t("backupCode") : t("authenticatorCode")}
                                <input name="code" key={String(backup)} autoComplete="one-time-code" required
                                    inputMode={backup ? "text" : "numeric"} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3" />
                            </label>
                            {error && <p role="alert">{error}</p>}
                            <button disabled={busy} className="block rounded-xl bg-blue-600 px-5 py-3 text-white">{t("verify")}</button>
                            <button type="button" className="text-sm text-blue-600" onClick={() => setBackup(!backup)}>
                                {backup ? t("useAuthenticator") : t("useBackupCode")}
                            </button>
                        </form>
                    ) : (
                        <>
                            <h1 className="text-2xl font-semibold tracking-tight">{login ? t("welcomeBack") : t("createYourAccount")}</h1>
                            <p className="mt-2 text-sm text-slate-500">{login ? t("signInToSkyCast") : t("localBrowserStorage")}</p>
                            <form onSubmit={submit} className="mt-7 space-y-5 text-sm">
                                {!login && (
                                    <div className="relative">
                                        <input id="display-name" name="name" type="text" placeholder=" " autoComplete="name" required maxLength={40}
                                            className="peer h-14 w-full rounded-xl border border-slate-300 bg-white px-3 pb-2 pt-6 text-sm text-slate-900 outline-none transition placeholder:text-transparent hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-[#3b506b] dark:bg-[#192b43] dark:text-[#edf4ff] dark:hover:border-[#526b8c] dark:focus:border-blue-400 dark:focus:ring-blue-400/15" />
                                        <label htmlFor="display-name" className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 transition-all peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-blue-600 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs dark:text-[#9aadc7] dark:peer-focus:text-blue-300"> {t("displayName")} </label>
                                    </div>
                                )}
                                <div className="relative">
                                    <input id="account-email" name="email" type="email" placeholder=" " autoComplete="email" required maxLength={254}
                                        className="peer h-14 w-full rounded-xl border border-slate-300 bg-white px-3 pb-2 pt-6 text-sm text-slate-900 outline-none transition placeholder:text-transparent hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-[#3b506b] dark:bg-[#192b43] dark:text-[#edf4ff] dark:hover:border-[#526b8c] dark:focus:border-blue-400 dark:focus:ring-blue-400/15" />
                                    <label htmlFor="account-email" className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 transition-all peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-blue-600 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs dark:text-[#9aadc7] dark:peer-focus:text-blue-300">{t("email")}</label>
                                </div>
                                <div className="relative">
                                    <input id="password" name="password" type={visible ? "text" : "password"} placeholder=" " required
                                        minLength={12} maxLength={128} autoComplete={login ? "current-password" : "new-password"}
                                        className="peer h-14 w-full rounded-xl border border-slate-300 bg-white px-3 pb-2 pt-6 pe-12 text-sm text-slate-900 outline-none transition placeholder:text-transparent hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-[#3b506b] dark:bg-[#192b43] dark:text-[#edf4ff] dark:hover:border-[#526b8c] dark:focus:border-blue-400 dark:focus:ring-blue-400/15" />
                                    <label htmlFor="password" className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 transition-all peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-blue-600 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs dark:text-[#9aadc7] dark:peer-focus:text-blue-300">{t("password")}</label>
                                    <button type="button" aria-label={visible ? t("hidePassword") : t("showPassword")} onClick={() => setVisible(!visible)}
                                        className="absolute inset-y-0 end-0 flex items-center px-4 text-slate-500 transition hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 dark:text-[#a9bad1] dark:hover:text-white">
                                        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {!login && <p className="-mt-3 text-xs text-slate-500 dark:text-[#9aadc7]">{t("useAtLeastCharacters")}</p>}
                                {!login && (
                                    <div className="relative">
                                        <input id="confirm-password" name="confirm" type={visible ? "text" : "password"} placeholder=" " autoComplete="new-password" required maxLength={128}
                                            className="peer h-14 w-full rounded-xl border border-slate-300 bg-white px-3 pb-2 pt-6 text-sm text-slate-900 outline-none transition placeholder:text-transparent hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-[#3b506b] dark:bg-[#192b43] dark:text-[#edf4ff] dark:hover:border-[#526b8c] dark:focus:border-blue-400 dark:focus:ring-blue-400/15" />
                                        <label htmlFor="confirm-password" className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 transition-all peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-blue-600 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs dark:text-[#9aadc7] dark:peer-focus:text-blue-300">{t("confirmPassword")}</label>
                                    </div>
                                )}
                            {error && <p role="alert" className="rounded-lg bg-rose-50 p-3 text-rose-700">{error}</p>}
                                <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
                                    {busy ? <><LoaderCircle className="animate-spin" size={18} /> {t("pleaseWait")}</> : <>{login ? t("signIn") : t("createAccount")} {login && <ArrowRight className="rtl:rotate-180" size={17} />}</>}
                                </button>
                            </form>
                            <p className="mt-5 text-center text-sm text-slate-600">
                                {login ? t("newToSkyCast") + " " : t("alreadyHaveAccount") + " "}
                                <Link className="font-semibold text-blue-600" href={login ? `/${locale}/account` : `/${locale}/account?mode=login`}>
                                    {login ? t("createAccount") : t("signIn")}
                                </Link>
                            </p>
                        </>
                    )}
                </section>
            </div>
        </main>
    );
}
