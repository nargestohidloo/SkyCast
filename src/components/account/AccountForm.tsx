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

export default function AccountForm({ login, unavailable = false }: { login: boolean; unavailable?: boolean }) {
    const user = useAccount();
    const { locale, dir, t, text } = useLocale();
    const [challenge, setChallenge] = useState(false);
    const [backup, setBackup] = useState(false);
    const [visible, setVisible] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    if (unavailable) {
        return (
            <main dir={dir} className="min-h-screen bg-[var(--canvas)] p-4 text-slate-800 dark:text-slate-100">
                <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-6xl flex-col">
                    <div className="flex items-center justify-end gap-2">
                        <LanguageToggle />
                        <ThemeSwitch />
                    </div>
                    <div className="flex flex-1 items-center justify-center py-10">
                        <section role="status" className="w-full max-w-xl rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
                            <span className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
                                <CloudSun size={28} strokeWidth={1.7} />
                            </span>
                            <h1 className="text-xl font-semibold tracking-tight">{text("Account features are not enabled yet", "امکانات حساب کاربری هنوز فعال نشده‌اند")}</h1>
                            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500 dark:text-slate-400">
                                {text("Sign-in and account storage are unavailable in this deployment until a persistent database is connected. The weather dashboard is still available.", "ورود و ذخیره اطلاعات حساب تا زمان اتصال پایگاه دادهٔ دائمی در این نسخه در دسترس نیست؛ بخش آب‌وهوا همچنان قابل استفاده است.")}
                            </p>
                            <Link href={`/${locale}`} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">
                                {t("backToSkyCast")}
                            </Link>
                        </section>
                    </div>
                </div>
            </main>
        );
    }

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
                <section className="relative isolate flex flex-col justify-between gap-6 bg-blue-950 p-6 text-white md:p-9">
                    <Image src="/images/mountain.png" alt="" fill sizes="(min-width:768px) 430px, 100vw" quality={100} className="-z-20 object-cover" />
                    <div className="absolute inset-0 -z-10 bg-linear-to-t from-blue-950/90 via-blue-900/20 to-blue-950/50" />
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
                            <form onSubmit={submit} className="mt-6 space-y-4 text-sm [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-slate-200 [&_input]:bg-slate-50 [&_input]:p-3 [&_label]:block [&_label]:space-y-1.5">
                                {!login && <label><span>{t("displayName")}</span><input name="name" autoComplete="name" required maxLength={40} /></label>}
                                <label><span>{t("email")}</span><input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
                                <div>
                                    <label htmlFor="password">{t("password")}</label>
                                    <div className="relative mt-1.5">
                                        <input id="password" name="password" type={visible ? "text" : "password"} required
                                            minLength={12} maxLength={128} autoComplete={login ? "current-password" : "new-password"} style={{ paddingInlineEnd: 48 }} />
                                        <button type="button" aria-label={visible ? t("hidePassword") : t("showPassword")} onClick={() => setVisible(!visible)}
                                            className="absolute inset-y-0 end-0 px-3 text-slate-500">
                                            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                    {!login && <p className="mt-1 text-xs text-slate-500">{t("useAtLeastCharacters")}</p>}
                                </div>
                                {!login && <label><span>{t("confirmPassword")}</span><input name="confirm" type={visible ? "text" : "password"} autoComplete="new-password" required maxLength={128} /></label>}
                                {error && <p role="alert" className="rounded-lg bg-rose-50 p-3 text-rose-700">{error}</p>}
                                <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
                                    {busy ? t("pleaseWait") : login ? t("signIn") : t("createAccount")} <ArrowRight className="rtl:rotate-180" size={17} />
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
