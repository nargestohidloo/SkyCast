"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, CloudSun, Eye, EyeOff, LoaderCircle, ShieldCheck, Sparkles } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import ThemeSwitch from "@/components/layout/ThemeSwitch";
import LanguageToggle from "@/components/layout/LanguageToggle";
import AccountControls from "./AccountControls";
import { useAccount } from "./AccountProvider";
import { useLocale } from "@/i18n/LocaleProvider";

type FloatingFieldProps = {
    id: string;
    name: string;
    label: string;
    type?: string;
    autoComplete?: string;
    required?: boolean;
    maxLength?: number;
    minLength?: number;
    trailing?: ReactNode;
};

function FloatingField({
    id, name, label, type = "text", autoComplete, required = true,
    maxLength, minLength, trailing,
}: FloatingFieldProps) {
    return (
        <div className="relative">
            <input
                id={id}
                name={name}
                type={type}
                placeholder=" "
                autoComplete={autoComplete}
                required={required}
                maxLength={maxLength}
                minLength={minLength}
                className={`peer h-[60px] w-full rounded-2xl border border-slate-200/90 bg-slate-50/80 px-4 pb-2 pt-5 text-[15px] text-slate-900 outline-none transition duration-200 placeholder:text-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-[#344963] dark:bg-[#14243a] dark:text-[#edf4ff] dark:hover:border-[#526b89] dark:focus:border-blue-400 dark:focus:bg-[#192c45] dark:focus:ring-blue-400/10 ${trailing ? "pe-12" : ""}`}
            />
            <label
                htmlFor={id}
                className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 rounded-md bg-transparent px-1 text-sm text-slate-500 transition-all duration-200 peer-focus:-top-0 peer-focus:translate-y-0 peer-focus:bg-white peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-blue-600 peer-[:not(:placeholder-shown)]:-top-0 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold dark:text-[#9aadc7] dark:peer-focus:bg-[#192c45] dark:peer-focus:text-blue-300 dark:peer-[:not(:placeholder-shown)]:bg-[#192c45]"
            >
                {label}
            </label>
            {trailing}
        </div>
    );
}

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
        const email = String(values.get("email") ?? "").trim();
        const password = String(values.get("password") ?? "");
        if (!login && !name) return setError(t("enterDisplayName"));
        if (!login && password !== values.get("confirm")) return setError(t("passwordsDoNotMatch"));

        setBusy(true);
        setError("");
        try {
            if (challenge) {
                const code = String(values.get("code") ?? "").trim();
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
        <main dir={dir} lang={locale} className="relative mx-auto flex min-h-dvh max-w-6xl flex-col px-4 py-5 sm:px-7 lg:px-8">
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-[420px] max-w-5xl rounded-full bg-blue-300/20 blur-[100px] dark:bg-blue-500/10" />

            <header className="mb-6 flex items-center justify-between">
                <Link href={`/${locale}`} className="group inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm backdrop-blur transition hover:border-blue-200 hover:text-blue-700 dark:border-[#344963] dark:bg-[#14243a]/75 dark:text-slate-300 dark:hover:border-blue-400/50 dark:hover:text-blue-200">
                    <ArrowLeft className="transition-transform group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5" size={16} />
                    {t("backToSkyCast")}
                </Link>
                <div className="flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 p-1.5 shadow-sm backdrop-blur dark:border-[#344963] dark:bg-[#14243a]/75">
                    <LanguageToggle />
                    <ThemeSwitch />
                </div>
            </header>

            <div className="my-auto grid overflow-hidden rounded-[30px] border border-white/80 bg-white/90 shadow-[0_28px_90px_-38px_rgba(30,64,120,0.32)] backdrop-blur-xl dark:border-[#2a3d56] dark:bg-[#101d30]/95 md:min-h-[650px] md:grid-cols-[1fr_1fr]">
                <aside className="relative isolate hidden flex-col justify-between overflow-hidden bg-[#102744] p-9 text-white md:flex lg:p-12">
                    <div className="absolute inset-0 -z-20 bg-[url(/images/secondmountain.png)] bg-cover bg-center opacity-80" />
                    <div className="absolute inset-0 -z-10 bg-linear-to-br from-[#102744]/90 via-[#163b66]/65 to-[#08182d]/95" />
                    <div className="absolute -end-24 top-28 -z-10 h-72 w-72 rounded-full border border-white/10" />
                    <div className="absolute -end-12 top-40 -z-10 h-48 w-48 rounded-full border border-white/10" />

                    <div className="flex items-center gap-3">
                        <div className="grid size-12 place-items-center rounded-2xl border border-white/20 bg-white/10 shadow-lg backdrop-blur">
                            <CloudSun size={27} />
                        </div>
                        <div>
                            <p className="text-xl font-bold tracking-tight">SkyCast</p>
                            <p className="text-xs text-blue-100/75">Weather, beautifully clear.</p>
                        </div>
                    </div>

                    <div className="max-w-md">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-50 backdrop-blur">
                            <Sparkles size={14} />
                            {login ? "Your sky is waiting" : "A clearer view starts here"}
                        </div>
                        <h1 className="text-4xl font-semibold leading-[1.18] tracking-tight lg:text-[42px]">
                            {t("yourWeatherCityByCity")}
                        </h1>
                        <p className="mt-5 max-w-sm text-sm leading-7 text-blue-100/80">
                            {login ? t("signInToSkyCast") : t("localBrowserStorage")}
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-blue-100/75">
                        <ShieldCheck size={15} />
                        <span>Account access protected by SkyCast</span>
                    </div>
                </aside>

                <section className="flex items-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
                    <div className="mx-auto w-full max-w-md">
                        {user ? (
                            <div className="space-y-6">
                                <div className="mb-8">
                                    <div className="mb-5 grid size-14 place-items-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-300/15">
                                        <CloudSun size={28} />
                                    </div>
                                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-300">SkyCast account</p>
                                    <h2 className="wrap-anywhere text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{t("welcome")}, {user.name}</h2>
                                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
                                </div>
                                <AccountControls />
                                <Link href={`/${locale}/settings`} className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:border-[#344963] dark:bg-[#14243a] dark:text-slate-200 dark:hover:border-blue-400/40 dark:hover:bg-blue-400/10 dark:hover:text-blue-200">
                                    {t("accountSettings")}
                                    <ArrowRight size={17} className="transition-transform group-hover:-translate-x-0.5 rtl:rotate-180" />
                                </Link>
                            </div>
                        ) : challenge ? (
                            <form onSubmit={submit} className="space-y-5">
                                <div className="mb-7">
                                    <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-400/10 dark:text-blue-300"><ShieldCheck size={24} /></div>
                                    <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{t("twoStepVerification")}</h2>
                                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{t("authenticatorCode")}</p>
                                </div>
                                <FloatingField id="verification-code" name="code" label={backup ? t("backupCode") : t("authenticatorCode")} autoComplete="one-time-code" />
                                {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
                                <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:translate-y-0 disabled:opacity-60">
                                    {busy ? <LoaderCircle className="animate-spin" size={18} /> : t("verify")}
                                </button>
                                <button type="button" className="w-full text-sm font-medium text-blue-600 transition hover:text-blue-700 dark:text-blue-300" onClick={() => setBackup(!backup)}>
                                    {backup ? t("useAuthenticator") : t("useBackupCode")}
                                </button>
                            </form>
                        ) : (
                            <>
                                <div className="mb-8">
                                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-300">Welcome to SkyCast</p>
                                    <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-[34px]">
                                        {login ? t("welcomeBack") : t("createYourAccount")}
                                    </h2>
                                    <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                                        {login ? t("signInToSkyCast") : t("localBrowserStorage")}
                                    </p>
                                </div>

                                <div className="mb-7 grid grid-cols-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-[#0b1728]">
                                    <Link href={`/${locale}/account?mode=login`} aria-current={login ? "page" : undefined}
                                        className={`rounded-xl px-3 py-2.5 text-center text-sm font-semibold transition ${login ? "bg-white text-slate-900 shadow-sm dark:bg-[#263b57] dark:text-white" : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"}`}>
                                        {t("signIn")}
                                    </Link>
                                    <Link href={`/${locale}/account`} aria-current={!login ? "page" : undefined}
                                        className={`rounded-xl px-3 py-2.5 text-center text-sm font-semibold transition ${!login ? "bg-white text-slate-900 shadow-sm dark:bg-[#263b57] dark:text-white" : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"}`}>
                                        {t("createAccount")}
                                    </Link>
                                </div>

                                <form onSubmit={submit} className="space-y-4">
                                    {!login && <FloatingField id="display-name" name="name" label={t("displayName")} autoComplete="name" maxLength={40} />}
                                    <FloatingField id="account-email" name="email" label={t("email")} type="email" autoComplete="email" maxLength={254} />
                                    <FloatingField
                                        id="account-password"
                                        name="password"
                                        label={t("password")}
                                        type={visible ? "text" : "password"}
                                        autoComplete={login ? "current-password" : "new-password"}
                                        minLength={12}
                                        maxLength={128}
                                        trailing={
                                            <button type="button" aria-label={visible ? t("hidePassword") : t("showPassword")} onClick={() => setVisible(!visible)}
                                                className="absolute inset-y-0 end-0 flex items-center px-4 text-slate-400 transition hover:text-blue-600 focus-visible:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 dark:text-slate-400 dark:hover:text-blue-300">
                                                {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        }
                                    />
                                    {!login && <p className="-mt-1 px-1 text-xs text-slate-500 dark:text-slate-400">{t("useAtLeastCharacters")}</p>}
                                    {!login && <FloatingField id="confirm-password" name="confirm" label={t("confirmPassword")} type={visible ? "text" : "password"} autoComplete="new-password" maxLength={128} />}

                                    {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}

                                    <button disabled={busy} className="group mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-blue-600 to-blue-500 px-5 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-600 hover:shadow-xl hover:shadow-blue-600/25 disabled:translate-y-0 disabled:opacity-60">
                                        {busy ? <><LoaderCircle className="animate-spin" size={18} /> {t("pleaseWait")}</> : <>{login ? t("signIn") : t("createAccount")} <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" /></>}
                                    </button>
                                </form>

                                <p className="mt-7 text-center text-sm text-slate-500 dark:text-slate-400">
                                    {login ? t("newToSkyCast") + " " : t("alreadyHaveAccount") + " "}
                                    <Link className="font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-300 dark:hover:text-blue-200" href={login ? `/${locale}/account` : `/${locale}/account?mode=login`}>
                                        {login ? t("createAccount") : t("signIn")}
                                    </Link>
                                </p>
                            </>
                        )}
                    </div>
                </section>
            </div>

            <footer className="py-5 text-center text-xs text-slate-400 dark:text-slate-500">
                © {new Date().getFullYear()} SkyCast
            </footer>
        </main>
    );
}
