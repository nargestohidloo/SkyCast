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
    { id: "account", label: "Account", fa: "حساب کاربری", description: "Your profile and sign-in details", descriptionFa: "اطلاعات پروفایل و ورود به حساب", icon: UserRound },
    { id: "security", label: "Security", fa: "امنیت", description: "Keep your account protected", descriptionFa: "از حساب کاربریت محافظت کن", icon: LockKeyhole },
    { id: "privacy", label: "Privacy", fa: "حریم خصوصی", description: "Control your data and history", descriptionFa: "مدیریت اطلاعات و تاریخچه", icon: Fingerprint },
    { id: "preferences", label: "Preferences", fa: "ترجیحات", description: "Make SkyCast work your way", descriptionFa: "اسکای‌کست رو مطابق سلیقه‌ات تنظیم کن", icon: SlidersHorizontal },
    { id: "subscription", label: "Subscription", fa: "اشتراک", description: "Your plan and features", descriptionFa: "وضعیت اشتراک و امکانات", icon: CreditCard },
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
            <div dir={fa ? "rtl" : "ltr"} lang={fa ? "fa" : "en"} className="w-[111.111%] min-w-0 space-y-3.5 pb-2 [zoom:0.9] sm:space-y-4">
                <section className="relative isolate overflow-hidden rounded-2xl border border-blue-200/80 bg-gradient-to-br from-white via-sky-50 to-blue-100/80 px-4 py-4 shadow-[0_8px_24px_rgba(47,112,190,0.09)] dark:border-blue-400/20 dark:from-[#172d47] dark:via-[#142a43] dark:to-[#19385a] sm:px-5 sm:py-4.5">
                    <div aria-hidden="true" className="pointer-events-none absolute -end-10 -top-16 -z-10 size-44 rounded-full bg-sky-300/25 blur-3xl dark:bg-sky-400/10" />
                    <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 start-1/3 -z-10 size-40 rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-400/10" />
                    <div className="relative flex min-w-0 items-center gap-3.5">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 text-white shadow-lg shadow-blue-700/20 ring-1 ring-white/60 dark:ring-white/10">
                            <CloudSun size={22} strokeWidth={1.8} />
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-sky-300">SKYCAST / {t("PERSONAL SPACE", "فضای شخصی")}</p>
                            <h2 className="mt-0.5 text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg">{t("Your settings, your SkyCast", "اسکای‌کست، مطابق سلیقه‌ی تو")}</h2>
                            <p className="mt-0.5 text-xs leading-5 text-slate-600 dark:text-blue-100/75">{t("Everything you need to shape your experience in one place.", "همه‌ی تنظیمات تجربه‌ی اسکای‌کست، یک‌جا و مرتب.")}</p>
                        </div>
                        <div className="hidden shrink-0 items-center gap-1.5 rounded-full border border-blue-200/80 bg-white/70 px-3 py-1.5 text-[10px] font-semibold text-blue-700 shadow-sm backdrop-blur sm:flex dark:border-blue-300/15 dark:bg-white/5 dark:text-blue-100">
                            <span className="size-1.5 rounded-full bg-sky-500 shadow-[0_0_0_3px_rgba(56,189,248,0.14)]" />
                            {t("PERSONALIZED", "شخصی‌سازی")}
                        </div>
                    </div>
                    <div className="relative mt-3.5 h-1 overflow-hidden rounded-full bg-blue-200/70 dark:bg-blue-950/60">
                        <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-blue-700 shadow-[0_0_10px_rgba(59,130,246,0.28)]" />
                    </div>
                </section>

                <div className="grid min-w-0 gap-3 lg:grid-cols-[190px_minmax(0,1fr)] lg:items-start lg:gap-3.5">
                    <nav aria-label={t("Settings categories", "دسته‌های تنظیمات")} className="min-w-0 rounded-2xl border border-blue-100/90 bg-white/90 p-1.5 shadow-[0_5px_18px_rgba(30,64,120,0.045)] backdrop-blur lg:sticky lg:top-3 lg:p-2 dark:border-[#2d4562] dark:bg-[#111f33]/95 dark:shadow-none">
                        <p className="hidden px-2.5 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-500/80 dark:text-blue-300/70 lg:block">{t("PREFERENCES", "تنظیمات")}</p>
                        <div className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col">
                            {sections.map(({ id, label, fa: persian, description, descriptionFa, icon: Icon }, index) => {
                                const selected = page === id;
                                return (
                                    <button key={id} type="button" aria-current={selected ? "page" : undefined}
                                        aria-label={fa ? persian : label} onClick={() => setPage(id)}
                                        className={selected
                                            ? "group relative flex min-h-10 shrink-0 items-center gap-2.5 rounded-xl border border-blue-200/80 bg-gradient-to-r from-sky-100/90 to-blue-50 px-2.5 py-2 text-start text-blue-900 shadow-sm shadow-blue-900/[0.04] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 lg:min-h-[58px] lg:w-full lg:px-2.5 dark:border-blue-400/20 dark:from-blue-500/20 dark:to-sky-500/[0.08] dark:text-blue-50"
                                            : "group flex min-h-10 shrink-0 items-center gap-2.5 rounded-xl border border-transparent px-2.5 py-2 text-start text-slate-600 transition-all hover:border-blue-100 hover:bg-sky-50/80 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 lg:min-h-[58px] lg:w-full dark:text-slate-300 dark:hover:border-blue-400/15 dark:hover:bg-blue-400/[0.07] dark:hover:text-blue-100"}>
                                        <span className={selected
                                            ? "grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-sky-500 to-blue-700 text-white shadow-sm shadow-blue-700/20"
                                            : "grid size-8 shrink-0 place-items-center rounded-lg border border-slate-200/80 bg-slate-50 text-slate-500 transition-colors group-hover:border-blue-200 group-hover:bg-white group-hover:text-blue-600 dark:border-[#344963] dark:bg-[#1a2b41] dark:text-slate-300 dark:group-hover:border-blue-400/30 dark:group-hover:bg-[#203a58] dark:group-hover:text-sky-200"}>
                                            <Icon size={16} strokeWidth={selected ? 2.1 : 1.8} />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block whitespace-nowrap text-xs font-semibold sm:text-[13px]">{fa ? persian : label}</span>
                                            <span className="mt-0.5 hidden truncate text-[10px] leading-4 text-slate-500 dark:text-slate-400 lg:block">{fa ? descriptionFa : description}</span>
                                        </span>
                                        <span className={selected ? "hidden size-1.5 shrink-0 rounded-full bg-blue-600 shadow-[0_0_0_3px_rgba(59,130,246,0.12)] lg:block dark:bg-sky-300" : "hidden"} />
                                        {index < sections.length - 1 && <span className="sr-only">{t("Next category", "دسته بعدی")}</span>}
                                    </button>
                                );
                            })}
                        </div>
                        <div className="mt-2 hidden rounded-xl border border-blue-100/80 bg-gradient-to-br from-sky-50/80 to-white px-3 py-2.5 dark:border-blue-400/10 dark:from-blue-500/[0.08] dark:to-[#13243a] lg:block">
                            <p className="text-[10px] font-semibold text-blue-800 dark:text-blue-200">{t("Need a fresh start?", "نیاز به شروع دوباره داری؟")}</p>
                            <p className="mt-0.5 text-[10px] leading-4 text-slate-500 dark:text-slate-400">{t("Your preferences stay saved on this browser.", "تنظیماتت روی همین مرورگر ذخیره می‌شن.")}</p>
                        </div>
                    </nav>

                    <main className="min-w-0 space-y-3">
                        <header className="relative flex min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-blue-100/90 bg-gradient-to-r from-white via-white to-sky-50/80 px-3.5 py-3 shadow-[0_4px_14px_rgba(30,64,120,0.035)] dark:border-[#2d4562] dark:from-[#132238] dark:via-[#132238] dark:to-[#172e49]">
                            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-100 to-blue-100 text-blue-700 ring-1 ring-blue-200/70 dark:from-blue-500/20 dark:to-sky-500/10 dark:text-sky-200 dark:ring-blue-300/15">
                                <ActiveIcon size={18} strokeWidth={1.9} />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-blue-500 dark:text-sky-300">{t("SETTINGS SECTION", "بخش تنظیمات")}</p>
                                <h2 className="mt-0.5 text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">{fa ? active.fa : active.label}</h2>
                            </div>
                            <span className="hidden rounded-full border border-blue-100 bg-blue-50/80 px-2.5 py-1 text-[10px] font-semibold text-blue-700 sm:inline-flex dark:border-blue-300/15 dark:bg-blue-400/10 dark:text-blue-200">0{sections.findIndex(item => item.id === page) + 1} / 0{sections.length}</span>
                            <span aria-hidden="true" className="absolute bottom-0 start-0 h-0.5 w-16 rounded-full bg-gradient-to-r from-sky-400 to-blue-600" />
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
            </div>
        </MainLayout>
    );
}
