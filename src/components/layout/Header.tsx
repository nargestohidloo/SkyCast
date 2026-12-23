"use client";

import Image from "next/image";
import WeatherNotifications from "./WeatherNotifications";
import Link from "next/link";
import { BarChart3, CalendarDays, MapPin, Search, ChevronRight, SlidersHorizontal, UserRound, UserRoundPlus } from "lucide-react";
import { usePreferences } from "@/hooks/usePreferences";
import type { HeaderProps } from "@/types/types";
import { useAccount } from "@/components/account/AccountProvider";
import ThemeSwitch from "./ThemeSwitch";
import LanguageToggle from "./LanguageToggle";
import { useLocale } from "@/i18n/LocaleProvider";

export default function Header({
    searchQuery,
    setSearchQuery,
    handleSearch,
    onOpenCitySearch,
    headerTitle,
    headerSubtitle,
    headerMeta,
    headerIcon,
}: HeaderProps) {
    const user = useAccount();
    const { name, inApp } = usePreferences();
    const { locale, t } = useLocale();
    const hasSearchInput = Boolean(setSearchQuery && handleSearch);

    return (
        <header className="flex min-h-[64px] flex-wrap items-center gap-2.5 rounded-xl border border-blue-100 bg-white px-3 py-2.5 text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:min-h-[68px] sm:px-4">
            <div className={`flex min-w-0 items-center ${hasSearchInput ? "w-full flex-[1_1_100%] sm:w-auto sm:flex-1" : "flex-1"}`}>
                {hasSearchInput ? (
                    <form
                        role="search"
                        onSubmit={(event) => {
                            event.preventDefault();
                            handleSearch?.();
                        }}
                        className="flex h-10 w-full max-w-md items-center gap-2 rounded-full border border-blue-100 bg-blue-50/60 px-3 transition focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100 dark:border-[#344764] dark:bg-[#17263b] dark:focus-within:border-blue-500 dark:focus-within:ring-blue-900/40"
                    >
                        <Search size={17} className="shrink-0 text-blue-700 dark:text-blue-300" />
                        <input
                            type="search"
                            value={searchQuery ?? ""}
                            onChange={(event) => setSearchQuery?.(event.target.value)}
                            placeholder={t("searchCity")}
                            aria-label={t("searchCity")}
                            className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-500 dark:text-slate-100 dark:placeholder:text-slate-400"
                        />
                        <button
                            type="submit"
                            aria-label={t("search")}
                            className="grid size-7 shrink-0 place-items-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                        >
                            <Search size={14} />
                        </button>
                    </form>
                ) : onOpenCitySearch ? (
                    <button
                        type="button"
                        onClick={onOpenCitySearch}
                        aria-label={t("searchCity")}
                        className="flex h-10 w-full max-w-md min-w-0 items-center gap-2 rounded-full border border-blue-100 bg-blue-50/60 px-3 text-start text-sm text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-[#344764] dark:bg-[#17263b] dark:text-slate-300 dark:hover:border-blue-500"
                    >
                        <Search size={17} className="shrink-0 text-blue-700 dark:text-blue-300" />
                        <span className="truncate">{t("searchCity")}</span>
                    </button>
                ) : headerTitle ? (
                    <div className="flex min-w-0 items-center gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                            {headerIcon === "cities" ? <MapPin size={19} strokeWidth={1.8} /> : headerIcon === "settings" ? <SlidersHorizontal size={19} strokeWidth={1.8} /> : <BarChart3 size={19} strokeWidth={1.8} />}
                        </span>
                        <div className="min-w-0">
                            <h1 className="truncate text-sm font-semibold sm:text-base">{headerTitle}</h1>
                            {headerSubtitle && <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400 sm:text-sm">{headerSubtitle}</p>}
                        </div>
                        {headerMeta && <span className="ms-2 hidden shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 lg:inline-flex"><CalendarDays size={14} />{headerMeta}</span>}
                    </div>
                ) : null}
            </div>
            <div className="ms-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
                <LanguageToggle /><ThemeSwitch />{inApp && <WeatherNotifications />}
                <span aria-hidden="true" className="mx-1 hidden h-8 w-px bg-slate-200 dark:bg-slate-700 sm:block" />
                <Link href={user ? `/${locale}/settings` : `/${locale}/account`} aria-label={user ? t("profileSettings") : t("signInOrCreate")}
                    className="flex items-center gap-2 rounded-full py-1 pe-1 ps-1 text-sm text-slate-800 transition hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-800 sm:ps-2">
                    <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        {user?.image?.startsWith("data:image/jpeg;base64,")
                            ? <Image unoptimized src={user.image} alt="" width={32} height={32} className="rounded-full" />
                            : user ? <UserRound size={18} /> : <UserRoundPlus size={18} />}
                    </span>
                    <span className="hidden max-w-36 truncate font-medium text-blue-700 dark:text-blue-300 sm:block">
                        {user ? name : t("createAccount")}
                    </span>
                    <ChevronRight className="hidden md:block rtl:rotate-180" size={15} />
                </Link>
            </div>
        </header>
    );
}
