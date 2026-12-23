"use client";

import { CreditCard, Fingerprint, LockKeyhole, SlidersHorizontal, UserRound } from "lucide-react";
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
    { id: "security", label: "Security", fa: "امنیت", hint: "Password and active sessions", hintFa: "رمز عبور و نشست‌های فعال", icon: LockKeyhole },
    { id: "privacy", label: "Privacy", fa: "حریم خصوصی", hint: "Your data and activity", hintFa: "داده‌ها و فعالیت‌های حساب", icon: Fingerprint },
    { id: "preferences", label: "Preferences", fa: "ترجیحات", hint: "Personalize SkyCast", hintFa: "شخصی‌سازی اسکای‌کست", icon: SlidersHorizontal },
    { id: "subscription", label: "Subscription", fa: "اشتراک", hint: "Plan and included features", hintFa: "طرح و امکانات فعلی", icon: CreditCard },
] as const;

type SectionId = (typeof sections)[number]["id"];

export default function SettingPage() {
    const { user, fa, t } = useSettings();
    const [page, setPage] = useState<SectionId>("account");
    const active = sections.find(item => item.id === page) ?? sections[0];
    const ActiveIcon = active.icon;

    return (
        <MainLayout
            headerTitle={t("Settings", "تنظیمات")}
            headerSubtitle={t("Manage your account and personalize SkyCast.", "حساب و تجربه شخصی خودت رو در اسکای‌کست مدیریت کن.")}
            headerIcon="settings"
        >
            <div dir={fa ? "rtl" : "ltr"} lang={fa ? "fa" : "en"} className="w-full min-w-0 py-2 sm:py-3">
                <nav aria-label={t("Settings categories", "دسته‌های تنظیمات")}
                    className="sticky top-2 z-30 mb-4 rounded-xl border border-slate-200 bg-white/95 p-1 shadow-sm backdrop-blur-md dark:border-[#2d4058] dark:bg-[#111f33]/95 sm:mb-5 sm:p-1.5">
                    <div className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {sections.map(({ id, label, fa: persian, icon: Icon }) => {
                            const selected = page === id;
                            const buttonClass = selected
                                ? "relative flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-50 px-3 text-xs font-medium text-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 dark:bg-blue-500/15 dark:text-blue-200 sm:min-h-11 sm:flex-1 sm:px-2 sm:text-sm"
                                : "relative flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-3 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 dark:text-slate-400 dark:hover:bg-[#192b41] dark:hover:text-slate-100 sm:min-h-11 sm:flex-1 sm:px-2 sm:text-sm";
                            return (
                                <button key={id} type="button" aria-current={selected ? "page" : undefined}
                                    aria-label={fa ? persian : label} onClick={() => setPage(id)} className={buttonClass}>
                                    <Icon size={16} strokeWidth={selected ? 2 : 1.7} />
                                    <span className="whitespace-nowrap">{fa ? persian : label}</span>
                                    {selected && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-blue-600 dark:bg-blue-400" />}
                                </button>
                            );
                        })}
                    </div>
                </nav>

                <main className="min-w-0">
                    <header className="mb-3 flex min-w-0 items-center gap-3 px-1 pb-2 sm:mb-4 sm:pb-3">
                        <div className="grid size-8 shrink-0 place-items-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-300">
                            <ActiveIcon size={17} strokeWidth={1.8} />
                        </div>
                        <div className="min-w-0">
                            <h2 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white sm:text-base">{fa ? active.fa : active.label}</h2>
                            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{fa ? active.hintFa : active.hint}</p>
                        </div>
                    </header>

                    <div className="min-w-0 space-y-3 sm:space-y-4">
                        {page === "account" && <Profile />}
                        {page === "security" && (user ? <Security user={user} /> : (
                            <Panel title={t("Account security", "امنیت حساب")} description={t("Sign in to manage your password and active sessions.", "برای مدیریت رمز عبور و نشست‌های فعال وارد حساب شو.")}>
                                <AccountControls />
                            </Panel>
                        ))}
                        {page === "privacy" && <Privacy />}
                        {page === "preferences" && <PreferencesPanel />}
                        {page === "subscription" && <Subscription />}
                    </div>
                </main>
            </div>
        </MainLayout>
    );
}
