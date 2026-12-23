"use client";

import { CloudSun, CreditCard, Fingerprint, LockKeyhole, SlidersHorizontal, UserRound } from "lucide-react";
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
    { id: "subscription", label: "Subscription", fa: "اشتراک", icon: CreditCard },
] as const;

type SectionId = (typeof sections)[number]["id"];

export default function SettingPage() {
    const { user, fa, t } = useSettings();
    const [page, setPage] = useState<SectionId>("account");
    const active = sections.find(item => item.id === page) ?? sections[0];
    const ActiveIcon = active.icon;
    const tones: Record<SectionId, { active: string; icon: string; marker: string }> = {
        account: { active: "bg-gradient-to-br from-sky-50 to-blue-100/80 text-sky-800 ring-1 ring-sky-200/80 dark:from-sky-500/20 dark:to-blue-500/10 dark:text-sky-200 dark:ring-sky-400/20", icon: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300", marker: "bg-sky-500" },
        security: { active: "bg-gradient-to-br from-violet-50 to-purple-100/80 text-violet-800 ring-1 ring-violet-200/80 dark:from-violet-500/20 dark:to-purple-500/10 dark:text-violet-200 dark:ring-violet-400/20", icon: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300", marker: "bg-violet-500" },
        privacy: { active: "bg-gradient-to-br from-emerald-50 to-teal-100/80 text-emerald-800 ring-1 ring-emerald-200/80 dark:from-emerald-500/20 dark:to-teal-500/10 dark:text-emerald-200 dark:ring-emerald-400/20", icon: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300", marker: "bg-emerald-500" },
        preferences: { active: "bg-gradient-to-br from-amber-50 to-orange-100/80 text-amber-800 ring-1 ring-amber-200/80 dark:from-amber-500/20 dark:to-orange-500/10 dark:text-amber-200 dark:ring-amber-400/20", icon: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300", marker: "bg-amber-500" },
        subscription: { active: "bg-gradient-to-br from-rose-50 to-pink-100/80 text-rose-800 ring-1 ring-rose-200/80 dark:from-rose-500/20 dark:to-pink-500/10 dark:text-rose-200 dark:ring-rose-400/20", icon: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300", marker: "bg-rose-500" },
    };
    const tone = tones[page];

    return (
        <MainLayout
            headerTitle={t("Settings", "تنظیمات")}
            headerSubtitle={t("Manage your account and personalize SkyCast.", "حساب و تجربه شخصی خودت رو در اسکای‌کست مدیریت کن.")}
            headerIcon="settings"
        >
            <div dir={fa ? "rtl" : "ltr"} lang={fa ? "fa" : "en"} className="w-full min-w-0 py-1.5 sm:py-2">
                <section className="relative mb-3 overflow-hidden rounded-2xl border border-sky-200/70 bg-gradient-to-r from-sky-50 via-white to-violet-50 px-3.5 py-3 shadow-[0_5px_18px_rgba(59,130,246,0.06)] dark:border-sky-400/15 dark:from-[#122b43] dark:via-[#142238] dark:to-[#211d3b] sm:mb-4 sm:px-4">
                    <div className="pointer-events-none absolute -end-8 -top-12 size-32 rounded-full bg-sky-200/40 blur-2xl dark:bg-sky-400/10" />
                    <div className="pointer-events-none absolute -bottom-12 start-1/3 size-28 rounded-full bg-violet-200/40 blur-2xl dark:bg-violet-400/10" />
                    <div className="relative flex min-w-0 items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-md shadow-blue-600/20">
                            <CloudSun size={20} strokeWidth={1.8} />
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">{t("Make SkyCast yours", "اسکای‌کست رو برای خودت تنظیم کن")}</p>
                            <p className="mt-0.5 text-[11px] leading-5 text-slate-600 dark:text-slate-300 sm:text-xs">{t("A few thoughtful settings for a better experience.", "چند تنظیم ساده برای تجربه‌ای بهتر و شخصی‌تر.")}</p>
                        </div>
                        <span className="hidden rounded-full border border-white/80 bg-white/70 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-sky-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-sky-200 sm:inline-flex">SKYCAST</span>
                    </div>
                </section>
                <nav aria-label={t("Settings categories", "دسته‌های تنظیمات")}
                    className="sticky top-2 z-30 mb-3 rounded-2xl border border-slate-200/90 bg-white/95 p-1.5 shadow-[0_6px_20px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-[#30435e] dark:bg-[#111f33]/95 sm:mb-4 sm:p-2">
                    <div className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {sections.map(({ id, label, fa: persian, icon: Icon }) => {
                            const selected = page === id;
                            const buttonClass = selected
                                ? `relative flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-3 text-xs font-semibold shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 sm:min-h-10 sm:flex-1 sm:px-2 sm:text-sm ${tones[id].active}`
                                : "relative flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-3 text-xs font-medium text-slate-500 transition-all hover:bg-slate-50 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 dark:text-slate-400 dark:hover:bg-[#192b41] dark:hover:text-slate-100 sm:min-h-10 sm:flex-1 sm:px-2 sm:text-sm";
                            return (
                                <button key={id} type="button" aria-current={selected ? "page" : undefined}
                                    aria-label={fa ? persian : label} onClick={() => setPage(id)} className={buttonClass}>
                                    <span className={`grid size-6 shrink-0 place-items-center rounded-lg transition-colors ${selected ? "bg-white/75 dark:bg-white/10" : "bg-slate-100 text-slate-500 dark:bg-[#20334b] dark:text-slate-300"}`}>
                                        <Icon size={14} strokeWidth={selected ? 2.2 : 1.7} />
                                    </span>
                                    <span className="whitespace-nowrap">{fa ? persian : label}</span>
                                    {selected && <span className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full ${tones[id].marker}`} />}
                                </button>
                            );
                        })}
                    </div>
                </nav>

                <main className="min-w-0">
                    <header className="mb-2 flex min-w-0 items-center gap-2.5 px-1 pb-1.5 sm:mb-3 sm:pb-2">
                        <div className={`grid size-9 shrink-0 place-items-center rounded-xl shadow-sm ${tone.icon}`}>
                            <ActiveIcon size={18} strokeWidth={1.9} />
                        </div>
                        <div className="min-w-0">
                            <h2 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white sm:text-base">{fa ? active.fa : active.label}</h2>
                        </div>
                    </header>

                    <div className="min-w-0 space-y-2.5 sm:space-y-3">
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
