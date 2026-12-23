"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, ArrowUpRight, Cloud } from "lucide-react";
import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import { getWeatherIcon } from "@/hooks/useWeather";
import { getWeather } from "@/services/weather";
import type { WeatherApiData } from "@/types/types";
import { useLocale } from "@/i18n/LocaleProvider";

const cities = [
    { id: 1, name: "Tehran", country: "Iran", latitude: 35.6892, longitude: 51.3890 },
    { id: 2, name: "London", country: "United Kingdom", latitude: 51.5072, longitude: -0.1276 },
    { id: 3, name: "Dubai", country: "United Arab Emirates", latitude: 25.2048, longitude: 55.2708 },
    { id: 4, name: "Seoul", country: "South Korea", latitude: 37.5665, longitude: 126.9780 },
];

function condition(code: number, text: (english: string, persian: string) => string) {
    if (code === 0) return text("Clear", "صاف");
    if (code <= 2) return text("Partly cloudy", "نیمه‌ابری");
    if (code === 3) return text("Cloudy", "ابری");
    if ([45, 48].includes(code)) return text("Fog", "مه‌آلود");
    if ([51, 53, 55, 56, 57].includes(code)) return text("Drizzle", "نم‌نم باران");
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return text("Rain", "بارانی");
    if ([71, 73, 75, 77, 85, 86].includes(code)) return text("Snow", "برفی");
    if ([95, 96, 99].includes(code)) return text("Thunderstorm", "رعدوبرق");
    return text("Weather conditions", "وضعیت آب‌وهوا");
}

export default function Location() {
    const { locale, text } = useLocale();
    const fmt = useWeatherFormat();
    const [weather, setWeather] = useState<(WeatherApiData | null)[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;
        Promise.all(cities.map(city => getWeather(city.latitude, city.longitude).catch(() => null)))
            .then(data => { if (active) setWeather(data); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, []);

    return (
        <section className="h-full w-full min-w-0 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm sm:p-4" aria-labelledby="popular-cities-title">
            <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                    <MapPin size={19} className="shrink-0 text-blue-600" />
                    <h2 id="popular-cities-title" className="truncate text-sm font-semibold text-slate-900">
                        {text("Popular cities", "شهرهای محبوب")}
                    </h2>
                </div>
                <Link href={`/${locale}/cities`} className="shrink-0 text-xs font-semibold text-blue-600 transition hover:text-blue-800">
                    {text("View all", "مشاهده همه")}
                </Link>
            </div>

            <div className="divide-y divide-slate-100">
                {cities.map((city, index) => {
                    const data = weather[index];
                    const Icon = data ? getWeatherIcon(data.current.weather_code, data.current.is_day) : Cloud;
                    return (
                        <article key={city.id} className="flex min-w-0 items-center justify-between gap-2 py-3 first:pt-1 last:pb-1">
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-slate-800">{locale === "fa" ? ({ Tehran: "تهران", London: "لندن", Dubai: "دبی", Seoul: "سئول" } as Record<string, string>)[city.name] ?? city.name : city.name}</p>
                                <p className="mt-0.5 truncate text-[11px] text-slate-400">{locale === "fa" ? ({ Iran: "ایران", "United Kingdom": "بریتانیا", "United Arab Emirates": "امارات متحده عربی", "South Korea": "کره جنوبی" } as Record<string, string>)[city.country] ?? city.country : city.country}</p>
                            </div>
                            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                                <Icon size={20} className="text-blue-500" aria-hidden="true" />
                                <div className="min-w-[48px] text-right">
                                    <p className="text-sm font-semibold tabular-nums text-slate-800">
                                        {data ? `${fmt.number(fmt.temp(data.current.temperature_2m))}${fmt.degree}` : loading ? "…" : "--"}
                                    </p>
                                    <p className="text-[10px] text-slate-400">
                                        {data ? condition(data.current.weather_code, text) : text("Unavailable", "ناموجود")}
                                    </p>
                                </div>
                                <Link
                                    href={`/${locale}/cities/${city.id}`}
                                    aria-label={text(`See weather details for ${city.name}`, `دیدن جزئیات آب‌وهوای ${city.name}`)}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                                >
                                    <ArrowUpRight size={16} />
                                </Link>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
