"use client";
import Image from "next/image";
import WeatherNotifications from "./WeatherNotifications";
import Link from "next/link";
import { BarChart3, CalendarDays, MapPin, Search, UserRound, ChevronRight, Globe2, SlidersHorizontal } from "lucide-react";
import { usePreferences } from "@/hooks/usePreferences";
import type { HeaderProps } from "@/types/types";
import { useAccount } from "@/components/account/AccountProvider";
import ThemeSwitch from "./ThemeSwitch";
import LanguageToggle from "./LanguageToggle";
import { useLocale } from "@/i18n/LocaleProvider";

export default function Header({ searchQuery, setSearchQuery, handleSearch, headerTitle, headerSubtitle, headerMeta, headerIcon }: HeaderProps) {
    const user = useAccount();
    const { name, inApp } = usePreferences();
    const { locale, t } = useLocale();
    const hasSearch = searchQuery !== undefined && setSearchQuery && handleSearch;
    return (
        <header className="flex min-h-[72px] flex-wrap items-center gap-3 rounded-2xl border border-blue-100 bg-white px-3 py-3 text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:min-h-[76px] sm:px-5">
            <div className="flex min-w-0 flex-1 items-center">
                {hasSearch ? (
                    <form role="search" onSubmit={event => { event.preventDefault(); handleSearch?.(); }}
                        className="flex h-10 min-w-0 w-full max-w-md items-center rounded-full border border-blue-100 bg-blue-50/60 pe-3 transition focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:focus-within:border-blue-500 dark:focus-within:ring-blue-950">
                        <button type="submit" aria-label={t("search")} className="shrink-0 p-2.5 text-blue-700 dark:text-blue-300"><Search size={18} /></button>
                        <input type="search" aria-label={t("searchCity")} placeholder={t("searchCity")} value={searchQuery ?? ""} onChange={event => setSearchQuery?.(event.target.value)}
                            className="min-w-0 flex-1 appearance-none border-none bg-transparent text-sm text-slate-800 outline-none ring-0 shadow-none placeholder:text-slate-400 focus:border-none focus:outline-none focus:ring-0 focus:shadow-none dark:text-slate-100" />
                    </form>
                ) : headerTitle ? (
                    <div className="flex min-w-0 items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                            {headerIcon === "cities" ? <MapPin size={19} strokeWidth={1.8} /> : headerIcon === "settings" ? <SlidersHorizontal size={19} strokeWidth={1.8} /> : <BarChart3 size={19} strokeWidth={1.8} />}
                        </span>
                        <div className="min-w-0">
                            <h1 className="truncate text-sm font-semibold sm:text-base">{headerTitle}</h1>
                            {headerSubtitle && <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400 sm:text-sm">{headerSubtitle}</p>}
                        </div>
                        {headerMeta && <span className="ms-2 hidden shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 lg:inline-flex"><CalendarDays size={14} />{headerMeta}</span>}
                        {(headerIcon === "cities" || headerIcon === "settings") && <div className="ms-auto hidden items-center gap-2.5 rounded-2xl border border-blue-100/80 bg-gradient-to-r from-blue-50/90 to-indigo-50/70 px-3.5 py-2 dark:border-slate-700 dark:from-slate-800 dark:to-indigo-950/40 md:flex">
                            <span className="grid size-9 place-items-center rounded-xl bg-white text-blue-600 shadow-sm dark:bg-slate-700 dark:text-blue-300">{headerIcon === "cities" ? <Globe2 size={18} strokeWidth={1.8} /> : <SlidersHorizontal size={18} strokeWidth={1.8} />}</span>
                            <span className="min-w-0">
                                <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200">{headerIcon === "cities" ? t("discoverWorldwide") : t("settingsHeaderTitle")}</span>
                                <span className="mt-0.5 block text-[11px] text-slate-500 dark:text-slate-400">{headerIcon === "cities" ? t("weatherEverywhere") : t("settingsHeaderDescription")}</span>
                            </span>
                        </div>}
                    </div>
                ) : null}
            </div>
            <div className="ms-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
                <LanguageToggle /><ThemeSwitch />{inApp && <WeatherNotifications />}
                <span aria-hidden="true" className="mx-1 hidden h-8 w-px bg-slate-200 dark:bg-slate-700 sm:block" />
                <Link href={user ? `/${locale}/settings` : `/${locale}/account`} aria-label={user ? t("profileSettings") : t("signInOrCreate")}
                    className="flex items-center gap-2 rounded-full py-1 pe-1 ps-1 text-sm text-slate-800 transition hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-800 sm:ps-2">
                    <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        {user?.image?.startsWith("data:image/jpeg;base64,") ? <Image unoptimized src={user.image} alt="" width={36} height={36} className="rounded-full" /> : <UserRound size={18} />}
                    </span>
                    {user ? <span className="hidden max-w-36 truncate md:block">{name}</span> : <span className="hidden font-medium text-blue-700 dark:text-blue-300 sm:block">{t("createAccount")}</span>}
                    <ChevronRight className="hidden md:block rtl:rotate-180" size={15} />
                </Link>
            </div>
        </header>
    );
}
