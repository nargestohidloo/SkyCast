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
                <section className="bg-white p-6 sm:p-10 dark:bg-slate-950">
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
                            <div className="mb-8">
                                <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{login ? t("welcomeBack") : t("createYourAccount")}</h1>
                                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">{login ? t("signInToSkyCast") : t("localBrowserStorage")}</p>
                            </div>
                            <form onSubmit={submit} className="space-y-5 text-sm [&_label]:block [&_label]:font-medium [&_label]:text-slate-700 dark:[&_label]:text-slate-200 [&_label>span]:mb-2 [&_label>span]:block [&_input]:mt-2 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-slate-200 [&_input]:bg-slate-50 [&_input]:px-4 [&_input]:py-3.5 [&_input]:text-slate-900 [&_input]:outline-none [&_input]:transition [&_input]:duration-200 [&_input]:placeholder:text-slate-400 [&_input]:focus:border-blue-400 [&_input]:focus:bg-white [&_input]:focus:ring-4 [&_input]:focus:ring-blue-500/10 dark:[&_input]:border-slate-700 dark:[&_input]:bg-slate-900 dark:[&_input]:text-white dark:[&_input]:focus:bg-slate-900">
                                {!login && <label><span>{t("displayName")}</span><input name="name" autoComplete="name" required maxLength={40} /></label>}
                                <label><span>{t("email")}</span><input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
                                <div>
                                    <label htmlFor="password" className="block font-medium text-slate-700 dark:text-slate-200">{t("password")}</label>
                                    <div className="relative mt-2">
                                        <input id="password" name="password" type={visible ? "text" : "password"} required
                                            minLength={12} maxLength={128} autoComplete={login ? "current-password" : "new-password"} style={{ paddingInlineEnd: 48 }} />
                                        <button type="button" aria-label={visible ? t("hidePassword") : t("showPassword")} onClick={() => setVisible(!visible)}
                                            className="absolute inset-y-0 end-0 px-3 text-slate-500">
                                            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                    {!login && <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{t("useAtLeastCharacters")}</p>}
                                </div>
                                {!login && <label><span>{t("confirmPassword")}</span><input name="confirm" type={visible ? "text" : "password"} autoComplete="new-password" required maxLength={128} /></label>}
                                {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">{error}</p>}
                                <button disabled={busy} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60">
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
