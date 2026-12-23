"use client";

import { Check, CloudSun, CreditCard, Fingerprint, LockKeyhole, SlidersHorizontal, UserRound } from "lucide-react";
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
    { id: "account", label: "Account", fa: "حساب کاربری", icon: UserRound },
    { id: "security", label: "Security", fa: "امنیت", icon: LockKeyhole },
    { id: "privacy", label: "Privacy", fa: "حریم خصوصی", icon: Fingerprint },
    { id: "preferences", label: "Preferences", fa: "ترجیحات", icon: SlidersHorizontal },
    { id: "subscription", label: "Plan", fa: "اشتراک", icon: CreditCard },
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
            headerSubtitle={t("Manage your account and personalize SkyCast.", "حساب و تجربه‌ی اسکای‌کست رو مدیریت کن.")}
            headerIcon="settings"
        >
            <div dir={fa ? "rtl" : "ltr"} lang={fa ? "fa" : "en"} className="w-full min-w-0 space-y-3 pb-2">
                <section className="flex min-w-0 flex-wrap items-center gap-3 rounded-2xl border border-sky-100 bg-white px-4 py-3 shadow-sm shadow-blue-900/[0.03] dark:border-[#2d4562] dark:bg-[#111f33]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-100 text-blue-700 dark:bg-blue-500/15 dark:text-sky-200">
                        <CloudSun size={21} />
                    </span>
                    <div className="min-w-0 flex-1">
                        <h2 className="text-sm font-bold text-slate-900 dark:text-white">{t("Make SkyCast yours", "اسکای‌کست رو مطابق سلیقه‌ات بچین")}</h2>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t("Your account, privacy and app preferences.", "حساب، حریم خصوصی و تنظیمات برنامه؛ همه یک‌جا.")}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5 text-[10px] font-semibold text-blue-700 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-sky-200">
                        <Check size={13} strokeWidth={2.4} />
                        <span>{t("Changes are saved as you go.", "تغییراتت همون لحظه ذخیره می‌شن.")}</span>
                    </div>
                    <span className="hidden rounded-full bg-sky-50 px-3 py-1 text-[10px] font-semibold text-blue-700 sm:inline-flex dark:bg-blue-500/10 dark:text-sky-200">SKYCAST</span>
                </section>

                <div className="grid min-w-0 gap-3 lg:grid-cols-[174px_minmax(0,1fr)] lg:items-start">
                    <nav aria-label={t("Settings categories", "دسته‌های تنظیمات")} className="min-w-0 rounded-2xl border border-sky-100 bg-white p-1.5 shadow-sm shadow-blue-900/[0.03] dark:border-[#2d4562] dark:bg-[#111f33]">
                        <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col">
                            {sections.map(({ id, label, fa: persian, icon: Icon }) => {
                                const selected = page === id;
                                return (
                                    <button key={id} type="button" aria-current={selected ? "page" : undefined}
                                        aria-label={fa ? persian : label} onClick={() => setPage(id)}
                                        className={selected
                                            ? "flex min-h-10 shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-3 py-2 text-start text-white shadow-sm shadow-blue-600/20 transition-colors lg:w-full"
                                            : "flex min-h-10 shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-start text-slate-600 transition-colors hover:bg-sky-50 hover:text-blue-700 lg:w-full dark:text-slate-300 dark:hover:bg-blue-500/10 dark:hover:text-sky-200"}>
                                        <Icon size={16} strokeWidth={1.9} />
                                        <span className="whitespace-nowrap text-xs font-semibold">{fa ? persian : label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </nav>

                    <main className="min-w-0 space-y-3">
                        <header className="flex items-center gap-2.5 px-1">
                            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sky-100 text-blue-700 dark:bg-blue-500/15 dark:text-sky-200">
                                <ActiveIcon size={17} />
                            </span>
                            <h2 className="text-sm font-bold text-slate-800 dark:text-white">{fa ? active.fa : active.label}</h2>
                            <span className="ms-auto text-[10px] font-medium text-slate-400">{String(sections.findIndex(item => item.id === page) + 1).padStart(2, "0")} / 05</span>
                        </header>
                        <div className="min-w-0 space-y-3">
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
