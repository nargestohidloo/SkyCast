"use client";

import {
    CreditCard,
    Fingerprint,
    LockKeyhole,
    SlidersHorizontal,
    UserRound,
    ChevronLeft,
    ChevronRight,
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
    {
        id: "account",
        label: "Account",
        fa: "حساب کاربری",
        hint: "Manage your personal information",
        hintFa: "اطلاعات شخصی و پروفایل خودت رو مدیریت کن",
        icon: UserRound,
    },
    {
        id: "security",
        label: "Security",
        fa: "امنیت",
        hint: "Password and active sessions",
        hintFa: "رمز عبور و نشست‌های فعال",
        icon: LockKeyhole,
    },
    {
        id: "privacy",
        label: "Privacy",
        fa: "حریم خصوصی",
        hint: "Manage your data and privacy",
        hintFa: "اطلاعات و حریم خصوصی خودت رو مدیریت کن",
        icon: Fingerprint,
    },
    {
        id: "preferences",
        label: "Preferences",
        fa: "تنظیمات شخصی",
        hint: "Customize your SkyCast experience",
        hintFa: "اسکای‌کست رو مطابق سلیقه‌ات تنظیم کن",
        icon: SlidersHorizontal,
    },
    {
        id: "subscription",
        label: "Subscription",
        fa: "اشتراک",
        hint: "Your plan and available features",
        hintFa: "طرح و امکانات اشتراک",
        icon: CreditCard,
    },
] as const;

type SectionId = (typeof sections)[number]["id"];

export default function SettingPage() {
    const { user, fa, t } = useSettings();
    const [page, setPage] = useState<SectionId>("account");

    const active = sections.find(item => item.id === page) ?? sections[0];
    const ActiveIcon = active.icon;
    const Arrow = fa ? ChevronLeft : ChevronRight;

    return (
        <MainLayout
            headerTitle={t("Settings", "تنظیمات")}
            headerSubtitle={t(
                "Manage your account and personalize SkyCast.",
                "حساب و تجربه شخصی خودت رو در اسکای‌کست مدیریت کن."
            )}
            headerIcon="settings"
        >
            <div
                dir={fa ? "rtl" : "ltr"}
                lang={fa ? "fa" : "en"}
                className="mx-auto w-full max-w-7xl px-1 py-3 sm:px-3"
            >
                <div className="grid items-start gap-4 lg:grid-cols-[208px_minmax(0,1fr)] xl:gap-5">
                    <aside className="min-w-0 lg:sticky lg:top-5">
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <div className="hidden border-b border-slate-100 px-4 py-3 dark:border-slate-800 lg:block">
                                <p className="text-[11px] font-semibold tracking-wider text-slate-400">
                                    {t("SETTINGS", "تنظیمات")}
                                </p>
                            </div>

                            <nav
                                aria-label={t("Settings categories", "دسته‌های تنظیمات")}
                                className="flex gap-1 overflow-x-auto p-2 lg:flex-col"
                            >
                                {sections.map(({ id, label, fa: persian, icon: Icon }) => {
                                    const selected = page === id;

                                    return (
                                        <button
                                            key={id}
                                            type="button"
                                            aria-current={selected ? "page" : undefined}
                                            onClick={() => setPage(id)}
                                            className={`
                                                flex min-h-10 shrink-0 items-center gap-2.5
                                                rounded-xl px-3 py-2 text-sm transition-colors
                                                lg:w-full
                                                ${selected
                                                    ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                                                }
                                            `}
                                        >
                                            <Icon size={17} strokeWidth={selected ? 2.1 : 1.8} className="shrink-0" />
                                            <span className="whitespace-nowrap">{fa ? persian : label}</span>
                                            {selected && (
                                                <Arrow size={14} className="ms-auto hidden shrink-0 lg:block" />
                                            )}
                                        </button>
                                    );
                                })}
                            </nav>

                            <div className="hidden border-t border-slate-100 p-2.5 dark:border-slate-800 lg:block">
                                <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800/60">
                                    <div className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-blue-100 text-sm font-semibold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                                        {user?.name?.slice(0, 1).toUpperCase() || <UserRound size={17} />}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="truncate text-xs font-semibold text-slate-800 dark:text-white">
                                            {user?.name || t("Guest profile", "حساب مهمان")}
                                        </p>
                                        <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                                            {user?.email || t("Local profile", "حساب محلی")}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    <main className="min-w-0">
                        <header className="mb-4 flex min-h-14 items-center gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
                            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300">
                                <ActiveIcon size={20} strokeWidth={1.9} />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
                                    {fa ? active.fa : active.label}
                                </h2>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                                    {fa ? active.hintFa : active.hint}
                                </p>
                            </div>
                        </header>

                        <div className="min-w-0 space-y-4">
                            {page === "account" && <Profile />}

                            {page === "security" && (
                                user ? (
                                    <Security user={user} />
                                ) : (
                                    <Panel
                                        title={t("Account security", "امنیت حساب")}
                                        description={t(
                                            "Sign in to manage your password and active sessions.",
                                            "برای مدیریت رمز عبور و نشست‌های فعال وارد حساب شو."
                                        )}
                                    >
                                        <AccountControls />
                                    </Panel>
                                )
                            )}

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
