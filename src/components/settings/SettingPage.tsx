"use client";

import {
    Bell, ChevronRight, CreditCard, Fingerprint, LockKeyhole,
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
import { Notifications, Subscription } from "./Services";

const sections = [
    { id: "account", label: "Account", fa: "حساب کاربری", hint: "Your profile and personal details", hintFa: "پروفایل و اطلاعات شخصی", icon: UserRound },
    { id: "security", label: "Security", fa: "امنیت", hint: "Password and active sessions", hintFa: "رمز عبور و نشست‌های فعال", icon: LockKeyhole },
    { id: "privacy", label: "Privacy", fa: "حریم خصوصی", hint: "Your data and saved activity", hintFa: "اطلاعات و فعالیت‌های ذخیره‌شده", icon: Fingerprint },
    { id: "preferences", label: "Preferences", fa: "ترجیحات", hint: "Make SkyCast feel like yours", hintFa: "اسکای‌کست رو مطابق سلیقه‌ات تنظیم کن", icon: SlidersHorizontal },
    { id: "notifications", label: "Notifications", fa: "اعلان‌ها", hint: "Choose what you want to hear about", hintFa: "انتخاب کن چه اعلان‌هایی دریافت کنی", icon: Bell },
    { id: "subscription", label: "Plan", fa: "اشتراک", hint: "Your SkyCast plan and features", hintFa: "طرح فعلی و امکانات اسکای‌کست", icon: CreditCard },
] as const;

export default function SettingPage() {
    const { user, fa, t } = useSettings();
    const [page, setPage] = useState<typeof sections[number]["id"]>("account");
    const active = sections.find(section => section.id === page) ?? sections[0];
    const ActiveIcon = active.icon;

    return (
        <MainLayout headerTitle={t("Settings", "تنظیمات")} headerSubtitle={t("Manage your account and personalize SkyCast.", "حساب و تجربهٔ شخصی خودت رو در اسکای‌کست مدیریت کن.")} headerIcon="settings">
            <div dir={fa ? "rtl" : "ltr"} lang={fa ? "fa" : "en"} className="mx-auto max-w-6xl py-3 sm:px-2">
                <div className="mb-5 mt-4 overflow-hidden rounded-3xl border border-blue-100/70 bg-linear-to-br from-blue-50 via-white to-sky-50 p-5 dark:border-slate-700/70 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950 sm:p-7">
                    <div className="flex items-center gap-3">
                        <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                            <SlidersHorizontal size={22} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-300">{t("YOUR SPACE", "فضای شخصی تو")}</p>
                            <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">{t("Make SkyCast yours", "اسکای‌کست رو برای خودت تنظیم کن")}</h2>
                            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{t("A few thoughtful settings make your weather experience feel just right.", "با چند تنظیم ساده، تجربه آب‌وهوا رو دقیقاً مطابق سلیقه‌ات کن.")}</p>
                        </div>
                    </div>
                </div>

                <div className="grid items-start gap-5 md:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)]">
                    <nav aria-label={t("Settings categories", "دسته‌های تنظیمات")}
                        className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900 md:sticky md:top-6 md:p-3">
                        <p className="px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">{t("SETTINGS MENU", "بخش‌های تنظیمات")}</p>
                        <div className="flex gap-1 overflow-x-auto md:flex-col">
                            {sections.map(({ id, label, fa: persian, icon: Icon }) => (
                                <button key={id} type="button" aria-current={page === id ? "page" : undefined}
                                    onClick={event => {
                                        setPage(id);
                                        event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
                                    }}
                                    className="group flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-950 aria-[current=page]:bg-blue-50 aria-[current=page]:text-blue-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white dark:aria-[current=page]:bg-blue-500/15 dark:aria-[current=page]:text-blue-300 md:w-full">
                                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500 transition group-aria-[current=page]:bg-blue-600 group-aria-[current=page]:text-white dark:bg-slate-800 dark:text-slate-400 dark:group-aria-[current=page]:bg-blue-500 dark:group-aria-[current=page]:text-white">
                                        <Icon size={16} strokeWidth={1.9} />
                                    </span>
                                    <span className="whitespace-nowrap">{fa ? persian : label}</span>
                                    <ChevronRight className="ms-auto hidden text-blue-500 rtl:rotate-180 md:group-aria-[current=page]:block" size={15} />
                                </button>
                            ))}
                        </div>
                        <div className="mt-3 hidden rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70 md:block">
                            <div className="flex items-center gap-2.5">
                                <div className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                                    {user?.name?.slice(0, 1).toUpperCase() || <UserRound size={16} />}
                                </div>
                                <div className="min-w-0">
                                    <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">{user?.name || t("Guest profile", "حساب مهمان")}</p>
                                    <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">{user?.email || t("Saved on this browser", "ذخیره‌شده در این مرورگر")}</p>
                                </div>
                            </div>
                        </div>
                    </nav>

                    <main className="min-w-0">
                        <div className="mb-4 flex items-center gap-3 px-1">
                            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                                <ActiveIcon size={19} />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">{fa ? active.fa : active.label}</h2>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{fa ? active.hintFa : active.hint}</p>
                            </div>
                        </div>
                        <div className="min-w-0 space-y-5">
                            {page === "account" && <Profile />}
                            {page === "security" && (user ? <Security user={user} /> :
                                <Panel title={t("Account security", "امنیت حساب")} description={t("Sign in to manage passwords and active devices.", "برای مدیریت رمز و دستگاه‌ها وارد شو.")}><AccountControls /></Panel>)}
                            {page === "privacy" && <Privacy />}
                            {page === "preferences" && <PreferencesPanel />}
                            {page === "notifications" && <Notifications />}
                            {page === "subscription" && <Subscription />}
                        </div>
                    </main>
                </div>
            </div>
        </MainLayout>
    );
}
