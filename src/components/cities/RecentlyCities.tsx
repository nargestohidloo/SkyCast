"use client";

import { useEffect, useState } from "react";
import { Clock, Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { City, WeatherApiData } from "@/types/types";
import { getWeather } from "@/services/weather";
import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import { useLocale } from "@/i18n/LocaleProvider";

interface RecentlyCitiesProps {
    cities: City[];
    onSelectCity: (city: City) => void;
}

function condition(code: number, text: (english: string, persian: string) => string) {
    if (code === 0) return text("Clear", "صاف");
    if (code <= 2) return text("Partly cloudy", "نیمه‌ابری");
    if (code === 3) return text("Cloudy", "ابری");
    if ([45, 48].includes(code)) return text("Fog", "مه‌آلود");
    if ([51, 53, 55, 56, 57].includes(code)) return text("Drizzle", "نم‌نم باران");
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return text("Rain", "بارانی");
    if ([71, 73, 75, 77, 85, 86].includes(code)) return text("Snow", "برفی");
    if ([95, 96, 99].includes(code)) return text("Thunderstorm", "رعدوبرق");
    return text("Weather", "آب‌وهوا");
}

function weatherIcon(code: number): LucideIcon {
    if (code === 0) return Sun;
    if (code <= 3) return Cloud;
    if ([45, 48].includes(code)) return CloudFog;
    if ([51, 53, 55, 56, 57].includes(code)) return CloudDrizzle;
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return CloudRain;
    if ([71, 73, 75, 77, 85, 86].includes(code)) return CloudSnow;
    if ([95, 96, 99].includes(code)) return CloudLightning;
    return Cloud;
}

function relativeVisitTime(timestamp: number | undefined, locale: string, text: (english: string, persian: string) => string) {
    if (!timestamp) return text("Recently viewed", "اخیراً بازدید شده");
    const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));
    if (minutes < 1) return text("Just now", "همین الان");
    if (minutes < 60) return locale === "fa" ? `${minutes} دقیقه پیش` : `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return locale === "fa" ? `${hours} ساعت پیش` : `${hours} hr ago`;
    const days = Math.floor(hours / 24);
    return locale === "fa" ? `${days} روز پیش` : `${days} day${days === 1 ? "" : "s"} ago`;
}

export default function RecentlyCities({ cities, onSelectCity }: RecentlyCitiesProps) {
    const { text, locale } = useLocale();
    const fmt = useWeatherFormat();
    const [weatherByCity, setWeatherByCity] = useState<Record<string, WeatherApiData>>({});

    useEffect(() => {
        let active = true;
        Promise.all(cities.map(async city => {
            const result = await getWeather(city.latitude, city.longitude).catch(() => null);
            return result ? [String(city.id), result] as const : null;
        })).then(results => {
            if (!active) return;
            setWeatherByCity(Object.fromEntries(results.filter((item): item is NonNullable<typeof item> => item !== null)));
        });
        return () => { active = false; };
    }, [cities]);

    return (
        <section aria-label={text("Recently visited cities", "شهرهای بازدیدشده")} className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <Clock size={16} className="text-blue-500" />
                <h2>{text("Recently visited", "شهرهای بازدیدشده")}</h2>
                <span className="text-xs font-normal text-slate-400">({cities.length}/5)</span>
            </div>
            {cities.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-4 py-5 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
                    {text("Cities you open will appear here.", "شهرهایی که صفحه آب‌وهوایشون رو باز کنی، اینجا نمایش داده می‌شن.")}
                </p>
            ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {cities.map(city => {
                        const weather = weatherByCity[String(city.id)];
                        const Icon = weather ? weatherIcon(weather.current.weather_code) : Cloud;
                        return (
                            <button type="button" key={`${city.id}-${city.latitude}-${city.longitude}`} onClick={() => onSelectCity(city)}
                                className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-start shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600">
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-300">
                                    <Icon size={23} />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{city.name}</span>
                                    <span className="mt-0.5 block truncate text-xs text-slate-500 dark:text-slate-400">{city.country}</span>
                                    <span className="mt-2 block text-[11px] text-slate-400">{relativeVisitTime(city.visitedAt, locale, text)}</span>
                                </span>
                                <span className="shrink-0 text-end">
                                    {weather ? (
                                        <>
                                            <span className="block text-lg font-bold tabular-nums text-slate-800 dark:text-slate-100">{fmt.number(fmt.temp(weather.current.temperature_2m))}{fmt.degree}</span>
                                            <span className="block text-[11px] text-slate-500 dark:text-slate-400">{condition(weather.current.weather_code, text)}</span>
                                        </>
                                    ) : <span className="text-xs text-slate-400">{text("Loading…", "در حال دریافت…")}</span>}
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}
        </section>
    );
}
