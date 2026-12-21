"use client";

import Image from "next/image";
import { House, Map, MapPin, ChartNoAxesCombined, Settings } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useLocale } from "@/i18n/LocaleProvider";

export default function SideBar() {
    const { locale, t } = useLocale();
    const MyData = [
        { id: 1, name: t("home"), icon: House, href: `/${locale}` },
        { id: 2, name: t("maps"), icon: Map, href: `/${locale}/maps` },
        { id: 3, name: t("cities"), icon: MapPin, href: `/${locale}/cities` },
        { id: 4, name: t("reports"), icon: ChartNoAxesCombined, href: `/${locale}/reports` },
        { id: 5, name: t("settings"), icon: Settings, href: `/${locale}/settings` },
    ];
    const pathname = usePathname();

    return (
        <div className="relative flex h-full w-full flex-col bg-white lg:min-h-full">
            <div className="hidden items-center justify-center lg:flex">
                <Link href={`/${locale}`} className="flex items-center gap-2 p-3" aria-label="SkyCast home">
                    <Image
                        src="/images/sky.png"
                        alt="SkyCast logo"
                        width={42}
                        height={42}
                        priority
                        className="h-[42px] w-[42px] shrink-0 object-contain"
                    />
                    <div className="flex flex-col">
                        <span className="text-[18px] font-bold text-blue-900">SkyCast</span>
                        <p className="text-[12px] text-blue-950">{t("tagline")}</p>
                    </div>
                </Link>
            </div>
            <nav className="flex h-full w-full items-center justify-around gap-1 lg:mt-5 lg:h-auto lg:flex-col lg:items-stretch lg:justify-start lg:gap-2">
                {MyData.map((val) => {
                    const Icon = val.icon;
                    const isActive = pathname === val.href;
                    return (
                        <Link key={val.id} href={val.href} aria-label={val.name}
                            aria-current={isActive ? "page" : undefined}
                            className={`flex h-12 flex-1 flex-col items-center justify-center gap-1 rounded-xl transition-colors lg:h-12 lg:flex-row lg:flex-none lg:justify-start lg:gap-3 lg:p-4 ${
                                isActive ? "bg-blue-100 text-blue-900" : "bg-white text-gray-600 hover:bg-blue-100/30"
                            }`}>
                            <Icon size={20} />
                            <span className="text-[10px] sm:text-[11px] lg:text-[14px]">{val.name}</span>
                        </Link>
                    );
                })}
            </nav>
            <div className="absolute bottom-10 left-0 hidden flex-col text-blue-950 ltr:lg:pl-5 rtl:lg:right-0 rtl:lg:left-auto rtl:lg:pr-5 lg:[@media(min-height:550px)]:flex lg:text-[12px]">
                <span>{t("betterDays")}</span><span>{t("startWith")}</span><span>{t("betterWeather")}</span>
            </div>
        </div>
    );
}
