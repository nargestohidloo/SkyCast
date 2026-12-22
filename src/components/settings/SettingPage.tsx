"use client";

import { ChevronRight, Fingerprint, SlidersHorizontal, UserRound } from "lucide-react";
import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import { useSettings } from "./Shared";
import Profile from "./Profile";
import Privacy from "./Privacy";
import PreferencesPanel from "./PreferencesPanel";

const sections = [
    { id: "profile", label: "Profile", fa: "پروفایل", icon: UserRound },
    { id: "privacy", label: "Privacy", fa: "حریم خصوصی", icon: Fingerprint },
    { id: "preferences", label: "Preferences", fa: "ترجیحات", icon: SlidersHorizontal },
] as const;

export default function SettingPage() {
    const { fa, t } = useSettings();
    const [page, setPage] = useState<typeof sections[number]["id"]>("profile");

    return (
        <MainLayout headerTitle={t("Settings", "تنظیمات")} headerSubtitle={t("Manage your local profile and personalize SkyCast.", "پروفایل محلی و تنظیمات اسکای‌کست رو مدیریت کن.")} headerIcon="settings">
            <div dir={fa ? "rtl" : "ltr"} lang={fa ? "fa" : "en"} className="mx-auto max-w-6xl py-3 sm:px-2">
                <div className="mt-6 grid items-start gap-5 md:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[235px_minmax(0,1fr)]">
                    <nav aria-label={t("Settings categories", "دسته‌های تنظیمات")}
                        className="flex gap-1 overflow-x-auto rounded-2xl border border-slate-100 bg-white p-2 shadow-sm md:sticky md:top-6 md:self-start md:flex-col md:p-3">
                        {sections.map(({ id, label, fa: persian, icon: Icon }) => (
                            <button key={id} aria-current={page === id ? "page" : undefined}
                                onClick={event => {
                                    setPage(id);
                                    event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
                                }}
                                className="group flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 aria-[current=page]:bg-blue-50 aria-[current=page]:text-blue-700 dark:aria-[current=page]:text-blue-300">
                                <Icon size={18} strokeWidth={1.8} />{fa ? persian : label}
                                <ChevronRight className="ms-auto hidden rtl:rotate-180 md:group-aria-[current=page]:block" size={15} />
                            </button>
                        ))}
                    </nav>
                    <div className="min-w-0 space-y-5">
                        {page === "profile" && <Profile />}
                        {page === "privacy" && <Privacy />}
                        {page === "preferences" && <PreferencesPanel />}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
