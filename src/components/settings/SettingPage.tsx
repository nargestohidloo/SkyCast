"use client";

import {
    CreditCard, Fingerprint, LockKeyhole,
    SlidersHorizontal, UserRound
} from "lucide-react";
import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import AccountControls from "@/components/account/AccountControls";
import { useSettings, Panel } from "./Shared";
import Profile from "./Profile";
import Security from "./Security";
import Privacy from "./Privacy";
import PreferencesPanel from "./PreferencesPanel";
import { Subscription } from "./Services";

const sections = [
    { id: "account", label: "Account", fa: "حساب کاربری", hint: "Profile and personal details", hintFa: "پروفایل و اطلاعات شخصی", icon: UserRound },
    { id: "security", label: "Security", fa: "امنیت", hint: "Password and sessions", hintFa: "رمز عبور و نشست‌ها", icon: LockKeyhole },
    { id: "privacy", label: "Privacy", fa: "حریم خصوصی", hint: "Data and activity", hintFa: "داده‌ها و فعالیت‌ها", icon: Fingerprint },
    { id: "preferences", label: "Preferences", fa: "ترجیحات", hint: "Personalize SkyCast", hintFa: "شخصی‌سازی اسکای‌کست", icon: SlidersHorizontal },
    { id: "subscription", label: "Plan", fa: "اشتراک", hint: "Plan and features", hintFa: "طرح و امکانات", icon: CreditCard },
] as const;

export default function SettingPage() {
    const { user, fa, t } = useSettings();
    const [page, setPage] = useState<typeof sections[number]["id"]>("account");
    const active = sections.find(section => section.id === page) ?? sections[0];
    const ActiveIcon = active.icon;

    return (
        <MainLayout headerTitle={t("Settings", "تنظیمات")} headerSubtitle={t("Manage your account and personalize SkyCast.", "حساب و تجربهٔ شخصی خودت رو در اسکای‌کست مدیریت کن.")} headerIcon="settings">
            <div dir={fa ? "rtl" : "ltr"} lang={fa ? "fa" : "en"} className="mx-auto w-full max-w-5xl px-1 pb-8 pt-2 sm:px-2">
                <nav aria-label={t("Settings categories", "دسته‌های تنظیمات")}
                    className="mb-6 rounded-2xl border border-slate-200/80 bg-white/90 p-2 shadow-sm shadow-slate-200/30 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none sm:p-3">
                    <div className="flex gap-2 overflow-x-auto pb-1 md:grid md:grid-cols-5 md:overflow-visible md:pb-0">
                        {sections.map(({ id, label, fa: persian, hint, hintFa, icon: Icon }) => (
                            <button key={id} type="button" aria-current={page === id ? "page" : undefined}
                                onClick={() => setPage(id)}
                                className="group flex min-h-14 min-w-32 flex-1 items-center gap-2.5 rounded-xl border border-transparent px-3 py-2.5 text-start transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 aria-[current=page]:border-blue-200 aria-[current=page]:bg-blue-50 aria-[current=page]:text-blue-800 dark:hover:bg-slate-800/80 dark:aria-[current=page]:border-blue-400/20 dark:aria-[current=page]:bg-blue-500/10 dark:aria-[current=page]:text-blue-200 md:min-w-0 md:justify-center md:px-2">
                                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500 transition-colors group-aria-[current=page]:bg-blue-100 group-aria-[current=page]:text-blue-700 dark:bg-slate-800 dark:text-slate-400 dark:group-aria-[current=page]:bg-blue-500/15 dark:group-aria-[current=page]:text-blue-300">
                                    <Icon size={17} strokeWidth={1.9} />
                                </span>
                                <span className="min-w-0">
                                    <span className="block whitespace-nowrap text-xs font-semibold sm:text-sm">{fa ? persian : label}</span>
                                    <span className="mt-0.5 hidden truncate text-[10px] text-slate-500 dark:text-slate-400 xl:block">{fa ? hintFa : hint}</span>
                                </span>
                            </button>
                        ))}
                    </div>
                </nav>

                <main className="min-w-0">
                    <div className="mb-5 flex items-center gap-3 px-1">
                        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                            <ActiveIcon size={19} />
                        </div>
                        <div className="min-w-0">
                            <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">{fa ? active.fa : active.label}</h2>
                            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{fa ? active.hintFa : active.hint}</p>
                        </div>
                    </div>
                    <div className="min-w-0 space-y-4 sm:space-y-5">
                        {page === "account" && <Profile />}
                        {page === "security" && (user ? <Security user={user} /> :
                            <Panel title={t("Account security", "امنیت حساب")} description={t("Sign in to manage passwords and active devices.", "برای مدیریت رمز و دستگاه‌ها وارد شو.")}><AccountControls /></Panel>)}
                        {page === "privacy" && <Privacy />}
                        {page === "preferences" && <PreferencesPanel />}
                        {page === "subscription" && <Subscription />}
                    </div>
                </main>
            </div>
        </MainLayout>
    );
}
