"use client";

import {
    CreditCard,
    Fingerprint,
    LockKeyhole,
    SlidersHorizontal,
    UserRound,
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
    { id: "account", label: "Account", fa: "حساب کاربری", hint: "Manage your personal information", hintFa: "اطلاعات شخصی و پروفایل خودت رو مدیریت کن", icon: UserRound },
    { id: "security", label: "Security", fa: "امنیت", hint: "Password and active sessions", hintFa: "رمز عبور و نشست‌های فعال", icon: LockKeyhole },
    { id: "privacy", label: "Privacy", fa: "حریم خصوصی", hint: "Manage your data and privacy", hintFa: "اطلاعات و حریم خصوصی خودت رو مدیریت کن", icon: Fingerprint },
    { id: "preferences", label: "Preferences", fa: "تنظیمات شخصی", hint: "Customize your SkyCast experience", hintFa: "اسکای‌کست رو مطابق سلیقه‌ات تنظیم کن", icon: SlidersHorizontal },
    { id: "subscription", label: "Subscription", fa: "اشتراک", hint: "Your plan and available features", hintFa: "طرح و امکانات اشتراک", icon: CreditCard },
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
                <div className="min-w-0">
                    <nav aria-label={t("Settings categories", "دسته‌های تنظیمات")} className="mb-4 min-w-0 sm:mb-5">
                        <div className="relative sm:hidden">
                            <div className="-mx-1 overflow-x-auto scroll-smooth px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                                <div className="flex w-max min-w-full gap-2 pe-5">
                                    {sections.map(({ id, label, fa: persian, icon: Icon }) => {
                                        const selected = page === id;
                                        return (
                                            <button key={id} type="button" aria-current={selected ? "page" : undefined} onClick={() => setPage(id)}
                                                className={`flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${selected
                                                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 dark:bg-blue-500 dark:text-white"
                                                    : "border border-slate-200 bg-white text-slate-600 dark:border-[#2b405b] dark:bg-[#101e32] dark:text-slate-300"
                                                }`}>
                                                <Icon size={16} strokeWidth={2} />
                                                <span>{fa ? persian : label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 start-0 w-5 bg-gradient-to-r from-[#EAF2FF] to-transparent dark:from-[#0b1729]" />
                            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 end-0 w-5 bg-gradient-to-l from-[#EAF2FF] to-transparent dark:from-[#0b1729]" />
                        </div>
                        <div className="hidden rounded-2xl border border-slate-200/80 bg-white/90 p-1.5 shadow-[0_8px_28px_rgba(15,35,70,0.045)] backdrop-blur dark:border-[#263b55] dark:bg-[#101e32]/95 sm:block sm:rounded-[24px] sm:p-2">
                            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2 lg:grid-cols-5">
                                {sections.map(({ id, label, fa: persian, hint, hintFa, icon: Icon }) => {
                                    const selected = page === id;
                                    return (
                                        <button key={id} type="button" aria-current={selected ? "page" : undefined} onClick={() => setPage(id)}
                                            className={`group relative flex min-h-[76px] min-w-0 items-center justify-start gap-3 rounded-[18px] px-3 py-3 text-start transition-all duration-200 ${selected
                                                ? "bg-gradient-to-br from-blue-50 to-sky-50 text-blue-800 ring-1 ring-inset ring-blue-100 shadow-sm dark:from-blue-400/20 dark:to-cyan-400/10 dark:text-sky-100 dark:ring-blue-300/25"
                                                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-[#1a2d46] dark:hover:text-white"
                                            }`}>
                                            <span className={`grid size-9 shrink-0 place-items-center rounded-xl transition-all ${selected ? "bg-white text-blue-600 shadow-sm dark:bg-blue-400/15 dark:text-blue-200" : "bg-slate-100 text-slate-500 group-hover:bg-white dark:bg-[#1b2d44] dark:text-slate-400 dark:group-hover:bg-[#263d59]"}`}>
                                                <Icon size={18} strokeWidth={selected ? 2.1 : 1.8} />
                                            </span>
                                            <span className="min-w-0 flex-1">
                                                <span className="block max-w-full whitespace-normal text-xs font-semibold leading-4 sm:text-sm">{fa ? persian : label}</span>
                                                <span className={`mt-0.5 hidden truncate text-[10px] leading-4 sm:block ${selected ? "text-blue-600/80 dark:text-blue-200/70" : "text-slate-400 dark:text-slate-500"}`}>{fa ? hintFa : hint}</span>
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </nav>

                    <main className="min-w-0">
                        <header className="mb-3 flex min-w-0 items-start gap-3 rounded-2xl border border-slate-200/80 bg-white px-3 py-3.5 shadow-sm dark:border-[#263b55] dark:bg-[#111f33] sm:mb-4 sm:items-center sm:rounded-[20px] sm:px-5 sm:py-4">
                            <div className="grid size-9 shrink-0 place-items-center rounded-xl sm:size-10 bg-blue-50 text-blue-600 dark:bg-blue-400/15 dark:text-sky-200">
                                <ActiveIcon size={20} strokeWidth={1.9} />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-base font-semibold text-slate-900 dark:text-white sm:text-lg">{fa ? active.fa : active.label}</h2>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">{fa ? active.hintFa : active.hint}</p>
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
            </div>
        </MainLayout>
    );
}
