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
                <nav
                    aria-label={t("Settings categories", "دسته‌های تنظیمات")}
                    className="sticky top-2 z-30 mb-4 min-w-0 rounded-2xl border border-slate-200/80 bg-white/95 p-1.5 shadow-[0_8px_24px_rgba(15,35,70,0.06)] backdrop-blur-xl dark:border-[#263b55] dark:bg-[#101e32]/95 dark:shadow-black/10 sm:mb-5 sm:rounded-[20px] sm:p-2"
                >
                    <div className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-5 sm:gap-2">
                        {sections.map(({ id, label, fa: persian, hint, hintFa, icon: Icon }) => {
                            const selected = page === id;
                            return (
                                <button
                                    key={id}
                                    type="button"
                                    aria-current={selected ? "page" : undefined}
                                    aria-label={fa ? persian : label}
                                    onClick={() => setPage(id)}
                                    className={selected
                                        ? "group relative flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl bg-blue-50 px-3 py-2 text-start text-blue-800 shadow-sm ring-1 ring-inset ring-blue-200/80 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 dark:bg-blue-400/10 dark:text-blue-100 dark:ring-blue-300/20 sm:min-h-[66px] sm:min-w-0 sm:rounded-[15px] sm:px-3 sm:py-2.5"
                                        : "group relative flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-start text-slate-600 transition-all duration-200 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 dark:text-slate-300 dark:hover:bg-[#1a2d46] dark:hover:text-white sm:min-h-[66px] sm:min-w-0 sm:rounded-[15px] sm:px-3 sm:py-2.5"
                                    }
                                >
                                    <span className={selected
                                        ? "grid size-8 shrink-0 place-items-center rounded-lg bg-white text-blue-700 shadow-sm dark:bg-blue-300/10 dark:text-blue-200 sm:size-9 sm:rounded-xl"
                                        : "grid size-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500 transition-colors group-hover:bg-white dark:bg-[#1b2d44] dark:text-slate-400 dark:group-hover:bg-[#263d59] sm:size-9 sm:rounded-xl"
                                    }>
                                        <Icon size={17} strokeWidth={selected ? 2.1 : 1.8} />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block whitespace-nowrap text-xs font-semibold sm:text-sm">{fa ? persian : label}</span>
                                        <span className={selected
                                            ? "mt-0.5 hidden truncate text-[10px] leading-4 text-blue-700/70 dark:text-blue-200/70 xl:block"
                                            : "mt-0.5 hidden truncate text-[10px] leading-4 text-slate-400 dark:text-slate-500 xl:block"
                                        }>{fa ? hintFa : hint}</span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </nav>

                <main className="min-w-0">
                    <header className="mb-3 flex min-w-0 items-center gap-3 border-b border-slate-200/80 px-1 pb-3 dark:border-[#263b55] sm:mb-4 sm:pb-4">
                        <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-200 sm:size-10">
                            <ActiveIcon size={19} strokeWidth={1.9} />
                        </div>
                        <div className="min-w-0">
                            <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white sm:text-lg">{fa ? active.fa : active.label}</h2>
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
        </MainLayout>
    );
}
