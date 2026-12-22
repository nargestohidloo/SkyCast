"use client";

import Image from "next/image";
import WeatherNotifications from "./WeatherNotifications";
import Link from "next/link";
import { Search, UserRound, ChevronRight } from "lucide-react";
import { usePreferences } from "@/hooks/usePreferences";
import type { HeaderProps } from "@/types/types";
import { useAccount } from "@/components/account/AccountProvider";
import ThemeSwitch from "./ThemeSwitch";
import LanguageToggle from "./LanguageToggle";
import { useLocale } from "@/i18n/LocaleProvider";

export default function Header({ searchQuery, setSearchQuery, handleSearch }: HeaderProps) {
    const user = useAccount();
    const { name, inApp } = usePreferences();
    const { locale, t } = useLocale();

    return (
        <header className="flex min-h-16 items-center gap-2 rounded-2xl border border-blue-100 bg-white px-2 shadow-sm sm:gap-4 sm:px-4">
            {searchQuery !== undefined && setSearchQuery && handleSearch && (
                <form role="search" onSubmit={event => { event.preventDefault(); handleSearch(); }}
                    className="me-auto flex h-10 min-w-0 flex-1 items-center rounded-full border border-blue-100 bg-blue-50/50 pe-3 focus-within:ring-0 sm:max-w-md">
                    <button aria-label={t("search")} className="p-2.5 text-blue-700"><Search size={18} /></button>
                    <input type="search" aria-label={t("searchCity")} placeholder={t("searchCity")} value={searchQuery}
                        onChange={event => setSearchQuery(event.target.value)}
                        className="min-w-0 flex-1 appearance-none border-none bg-transparent text-sm text-slate-800 outline-none ring-0 shadow-none focus:border-none focus:outline-none focus:ring-0 focus:shadow-none focus-visible:border-none focus-visible:outline-none focus-visible:ring-0" />
                </form>
            )}
            <LanguageToggle />
            <ThemeSwitch />
            {inApp && <WeatherNotifications />}
            <Link href={user ? `/${locale}/settings` : `/${locale}/account`} aria-label={user ? t("profileSettings") : t("signInOrCreate")} className="flex items-center gap-2 text-sm text-slate-800">
                <span className="grid size-9 place-items-center rounded-full bg-blue-100 text-blue-700">{user?.image?.startsWith("data:image/jpeg;base64,") ? <Image unoptimized src={user.image} alt="" width={36} height={36} className="rounded-full" /> : <UserRound size={18} />}</span>
                {user ? <span className="hidden max-w-36 truncate md:block">{name}</span>
                    : <span className="hidden font-medium text-blue-700 sm:block">{t("createAccount")}</span>}
                <ChevronRight className="hidden md:block rtl:rotate-180" size={16} />
            </Link>
        </header>
    );
}
