"use client";

import { Bell, ChevronRight, CreditCard, Fingerprint, LockKeyhole, SlidersHorizontal, UserRound } from "lucide-react";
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
    { id: "account", label: "Account", fa: "حساب کاربری", icon: UserRound },
    { id: "security", label: "Security", fa: "امنیت", icon: LockKeyhole },
    { id: "privacy", label: "Privacy", fa: "حریم خصوصی", icon: Fingerprint },
    { id: "notifications", label: "Notifications", fa: "اعلان‌ها", icon: Bell },
    { id: "preferences", label: "Preferences", fa: "ترجیحات", icon: SlidersHorizontal },
    { id: "subscription", label: "Subscription", fa: "اشتراک", icon: CreditCard },
] as const;

export default function SettingPage() {
    const { user, fa, t } = useSettings();
    const [page, setPage] = useState<typeof sections[number]["id"]>("account");
    const [query, setQuery] = useState("");
    const [search, setSearch] = useState("");
    const [attempt, setAttempt] = useState(0);

    function findCity() {
        if (!query.trim()) return;
        setSearch(query.trim());
        setAttempt(n => n + 1);
        setPage("preferences");
    }

    return (
        <MainLayout searchQuery={query} setSearchQuery={setQuery} handleSearch={findCity}>
            <div dir={fa ? "rtl" : "ltr"} lang={fa ? "fa" : "en"} className="mx-auto max-w-6xl py-3 sm:px-2">
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t("Settings", "تنظیمات")}</h1>
                <p className="mt-1 text-sm text-slate-600">{t("Manage your account and personalize SkyCast.", "حساب و تجربهٔ شخصی خود را در اسکای‌کست مدیریت کنید.")}</p>
                <div className="mt-6 grid items-start gap-5 md:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[235px_minmax(0,1fr)]">
                    <nav aria-label={t("Settings categories", "دسته‌های تنظیمات")}
                        className="flex gap-1 overflow-x-auto rounded-2xl border border-slate-100 bg-white p-2 shadow-sm md:sticky md:top-4 md:flex-col md:p-3">
                        {sections.map(({ id, label, fa: persian, icon: Icon }) => (
                            <button key={id} aria-current={page === id ? "page" : undefined}
                                onClick={event => {
                                    setPage(id);
                                    setSearch("");
                                    event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
                                }}
                                className="group flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 aria-[current=page]:bg-blue-50 aria-[current=page]:text-blue-700 dark:aria-[current=page]:text-blue-300">
                                <Icon size={18} strokeWidth={1.8} />{fa ? persian : label}
                                <ChevronRight className="ms-auto hidden rtl:rotate-180 md:group-aria-[current=page]:block" size={15} />
                            </button>
                        ))}
                    </nav>
                    <div className="min-w-0 space-y-5">
                        {page === "account" && <Profile />}
                        {page === "security" && (user ? <Security user={user} /> :
                            <Panel title={t("Account security", "امنیت حساب")} description={t("Sign in to manage passwords and active devices.", "برای مدیریت رمز و دستگاه‌ها وارد شوید.")}><AccountControls /></Panel>)}
                        {page === "privacy" && <Privacy />}
                        {page === "notifications" && <Notifications />}
                        {page === "preferences" && <PreferencesPanel key={attempt} initialQuery={search} />}
                        {page === "subscription" && <Subscription />}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
