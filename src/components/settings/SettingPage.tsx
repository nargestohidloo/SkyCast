"use client";

import {
    CreditCard,
    Fingerprint,
    LockKeyhole,
    SlidersHorizontal,
    UserRound,
    ChevronRight,
    Settings2,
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
            <div dir={fa ? "rtl" : "ltr"} lang={fa ? "fa" : "en"} className="w-full py-3">
                <div className="mb-5 overflow-hidden rounded-[26px] border border-blue-100/80 bg-gradient-to-br from-white via-[#f8fbff] to-[#edf5ff] p-5 shadow-[0_12px_35px_rgba(47,91,150,0.07)] dark:border-[#263d59] dark:from-[#17283e] dark:via-[#14243a] dark:to-[#172d49] sm:p-6">
                    <div className="flex items-center gap-4">
                        <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20 dark:bg-blue-500">
                            <Settings2 size={23} strokeWidth={1.8} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-300">{t("PERSONAL SPACE", "فضای شخصی")}</p>
                            <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-white">{t("Make SkyCast yours", "اسکای‌کست رو برای خودت تنظیم کن")}</h2>
                            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{t("Everything you need to manage your account and experience, all in one place.", "همه چیزهایی که برای مدیریت حساب و شخصی‌سازی تجربه‌ات نیاز داری، یک‌جا جمع شده.")}</p>
                        </div>
                    </div>
                </div>

                <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[230px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)]">
                    <nav aria-label={t("Settings categories", "دسته‌های تنظیمات")} className="min-w-0 rounded-[22px] border border-slate-200/80 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-5">
                        <p className="hidden px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 lg:block dark:text-slate-500">{t("SETTINGS MENU", "بخش‌های تنظیمات")}</p>
                        <div className="flex gap-1.5 overflow-x-auto lg:flex-col lg:overflow-visible">
                            {sections.map(({ id, label, fa: persian, hint, hintFa, icon: Icon }) => {
                                const selected = page === id;
                                return (
                                    <button key={id} type="button" aria-current={selected ? "page" : undefined} onClick={() => setPage(id)}
                                        className={`group relative flex min-h-12 shrink-0 items-center gap-3 rounded-[15px] px-3 py-2.5 text-start transition-all duration-200 lg:w-full ${selected
                                            ? "bg-blue-50 text-blue-800 ring-1 ring-inset ring-blue-100 dark:bg-blue-500/15 dark:text-blue-200 dark:ring-blue-400/20"
                                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                                        }`}>
                                        <span className={`grid size-9 shrink-0 place-items-center rounded-xl transition-colors ${selected ? "bg-white text-blue-600 shadow-sm dark:bg-blue-400/15 dark:text-blue-200" : "bg-slate-100 text-slate-500 group-hover:bg-white dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-slate-700"}`}>
                                            <Icon size={18} strokeWidth={selected ? 2.1 : 1.8} />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block whitespace-nowrap text-sm font-semibold">{fa ? persian : label}</span>
                                            <span className={`mt-0.5 hidden truncate text-[11px] leading-4 lg:block ${selected ? "text-blue-600/80 dark:text-blue-200/70" : "text-slate-400 dark:text-slate-500"}`}>{fa ? hintFa : hint}</span>
                                        </span>
                                        <ChevronRight size={15} className={`hidden shrink-0 lg:block ${selected ? "text-blue-500" : "text-slate-300 dark:text-slate-600"} ${fa ? "rotate-180" : ""}`} />
                                    </button>
                                );
                            })}
                        </div>
                    </nav>

                    <main className="min-w-0">
                        <header className="mb-4 flex items-center gap-3 rounded-[20px] border border-slate-200/80 bg-white px-4 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:px-5">
                            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300">
                                <ActiveIcon size={20} strokeWidth={1.9} />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-base font-semibold text-slate-900 dark:text-white sm:text-lg">{fa ? active.fa : active.label}</h2>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">{fa ? active.hintFa : active.hint}</p>
                            </div>
                        </header>

                        <div className="min-w-0 space-y-4">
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
