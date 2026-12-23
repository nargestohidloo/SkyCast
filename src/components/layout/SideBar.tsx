"use client";

import Image from "next/image";
import { House, Map, MapPin, ChartNoAxesCombined, Settings, UserRound } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useLocale } from "@/i18n/LocaleProvider";

export default function SideBar() {
    const { locale, t, text } = useLocale();
    const MyData = [
        { id: 1, name: t("home"), icon: House, href: `/${locale}` },
        { id: 2, name: t("maps"), icon: Map, href: `/${locale}/maps` },
        { id: 3, name: t("cities"), icon: MapPin, href: `/${locale}/cities` },
        { id: 4, name: t("reports"), icon: ChartNoAxesCombined, href: `/${locale}/reports` },
        { id: 5, name: t("settings"), icon: Settings, href: `/${locale}/settings` },
        { id: 6, name: text("About me", "درباره من"), icon: UserRound, href: `/${locale}/about` },
    ];
    const pathname = usePathname();

    return (
        <div className="relative flex h-full w-full flex-col rounded-2xl bg-white px-3 py-4 dark:bg-slate-900 lg:min-h-full lg:px-2.5 lg:py-4">
            <div className="hidden lg:block">
                <Link
                    href={`/${locale}`}
                    aria-label={text("SkyCast home", "صفحه اصلی اسکای‌کست")}
                    className="flex items-center gap-2.5 rounded-xl px-2.5 py-3 transition-colors duration-200 hover:bg-blue-50/70 dark:hover:bg-slate-800 dark:hover:ring-1 dark:hover:ring-slate-700"
                >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-slate-800">
                        <Image
                            src="/images/sky.png"
                            alt="SkyCast logo"
                            width={40}
                            height={40}
                            priority
                            className="h-10 w-10 object-contain"
                        />
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                        <span className="text-[19px] font-bold leading-tight tracking-tight text-blue-950 dark:text-slate-100">{locale === "fa" ? "اسکای کست" : "SkyCast"}</span>
                        <span className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{t("tagline")}</span>
                    </span>
                </Link>
                <div className="mx-3 mb-4 mt-1.5 h-px bg-slate-100 dark:bg-slate-800" />
            </div>

            <nav aria-label={text("Main navigation", "ناوبری اصلی")} className="flex h-full w-full items-center justify-around gap-1 lg:h-auto lg:flex-col lg:items-stretch lg:justify-start lg:gap-1.5">
                {MyData.map((val) => {
                    const Icon = val.icon;
                    const isActive = pathname === val.href || (val.id !== 1 && pathname.startsWith(`${val.href}/`));
                    return (
                        <Link
                            key={val.id}
                            href={val.href}
                            aria-label={val.name}
                            aria-current={isActive ? "page" : undefined}
                            className={`group flex h-12 flex-1 flex-col items-center justify-center gap-1 rounded-xl border border-transparent px-2 transition-all duration-200 lg:h-[46px] lg:flex-row lg:flex-none lg:justify-start lg:gap-2.5 lg:px-3 ${
                                isActive
                                    ? "bg-blue-100 font-semibold text-blue-900 shadow-sm dark:border-blue-400/20 dark:bg-blue-500/20 dark:text-blue-200 dark:shadow-none"
                                    : "bg-transparent text-slate-600 hover:border-blue-100 hover:bg-blue-50 hover:text-blue-800 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-700/80 dark:hover:text-white"
                            }`}
                        >
                            <Icon
                                size={20}
                                strokeWidth={isActive ? 2.3 : 1.9}
                                className={isActive ? "" : "transition-colors group-hover:text-current"}
                            />
                            <span className="whitespace-nowrap text-[10px] sm:text-[11px] lg:text-[13px]">{val.id === 6 ? <><span className="lg:hidden">{text("About", "درباره")}</span><span className="hidden lg:inline">{val.name}</span></> : val.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="absolute bottom-8 left-0 hidden flex-col gap-1 text-[12px] leading-relaxed text-slate-500 ltr:lg:pl-7 rtl:lg:right-0 rtl:lg:left-auto rtl:lg:pr-7 dark:text-slate-400 lg:[@media(min-height:550px)]:flex">
                <span>{t("betterDays")}</span>
                <span>{t("startWith")}</span>
                <span>{t("betterWeather")}</span>
            </div>
        </div>
    );
}
