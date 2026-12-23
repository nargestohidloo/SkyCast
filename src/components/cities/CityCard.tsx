import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import { createElement } from "react";
import Link from "next/link";
import { Heart, Trash2, Droplets, Wind } from "lucide-react";
import { getWeatherIcon } from "@/hooks/useWeather";
import type { City, CityWeatherData } from "@/types/types";
import { useLocale } from "@/i18n/LocaleProvider";

interface CityCardProps {
    item: CityWeatherData;
    onRemove: (city: City) => void;
    favorite: boolean;
    onSelectCity: (city: City) => void;
    onToggle: (item: CityWeatherData) => void;
}

export default function CityCard({ item, favorite, onSelectCity, onToggle, onRemove }: CityCardProps) {
    const fmt = useWeatherFormat();
    const { t, locale } = useLocale();
    const { city, current, daily } = item;
    const cityName = locale === "fa" && city.name === "Tehran" ? "تهران" : city.name;
    const countryName = locale === "fa" && city.country === "Iran" ? "ایران" : city.country;
    return (
        <article className="relative rounded-2xl border border-[#cbdcf1] bg-[#f5f8fe] shadow-[0_8px_24px_rgba(41,76,122,0.10)] transition-all duration-300 hover:-translate-y-1 hover:border-[#9bbce5] hover:bg-white hover:shadow-[0_16px_34px_rgba(41,76,122,0.16)] dark:border-[#344b66] dark:bg-[#17283d] dark:hover:border-[#52739b] dark:hover:bg-[#1b3049]">
            <button onClick={() => onSelectCity(city)} className="block w-full rounded-2xl p-4 text-start">
                <span className="block truncate pe-20 text-lg font-semibold">{cityName}</span>
                <span className="block truncate pe-20 text-sm text-slate-500">{countryName}</span>
                <span className="block text-xs text-slate-500">{new Date(current.time).toLocaleDateString(fmt.locale, { year: "numeric", month: "short", day: "numeric" }) + " " + fmt.time(current.time)} {t("local")}</span>
                <span className="my-3 flex items-center justify-between gap-2">
                    <span>
                        <span className="block text-3xl font-medium tracking-tight">{fmt.number(Math.round(fmt.temp(current.temperature_2m)), 0)}{fmt.degree}</span>
                        <span className="text-xs text-slate-600">{t("feelsLike")} {fmt.number(Math.round(fmt.temp(current.apparent_temperature)), 0)}°</span>
                    </span>
                    <span className="flex flex-col items-center gap-1 text-xs text-slate-600">
                        {createElement(getWeatherIcon(current.weather_code, current.is_day), {
                            size: 38, strokeWidth: 1.6,
                            className: current.is_day ? "text-sky-600" : "text-indigo-500",
                        })}
                        {t("high")} {fmt.number(Math.round(fmt.temp(daily.temperature_2m_max[0])), 0)}° · {t("low")} {fmt.number(Math.round(fmt.temp(daily.temperature_2m_min[0])), 0)}°
                    </span>
                </span>
                <span className="flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3 text-sm text-slate-600">
                    <span className="flex items-center gap-1"><Droplets size={16} /> {fmt.number(current.relative_humidity_2m, 0)}%</span>
                    <span className="flex items-center gap-1"><Wind size={16} /> {fmt.wind(current.wind_speed_10m)}</span>
                </span>
            </button>
            <div className="px-4 pb-3">
                <Link href={`/${locale}/cities/${city.id}?name=${encodeURIComponent(city.name)}&country=${encodeURIComponent(city.country)}&lat=${city.latitude}&lon=${city.longitude}`} className="flex w-full items-center justify-center rounded-xl border border-blue-200 bg-blue-50 px-3 py-2.5 text-sm font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-100 dark:border-[#3d5878] dark:bg-[#203a57] dark:text-blue-200 dark:hover:bg-[#294968]">
                    {t("seeMore")}
                </Link>
            </div>
            <button aria-label={`${t("removeCity")} ${city.name}`} onClick={() => onRemove(city)}
                className="absolute right-12 top-3 rtl:right-auto rtl:left-12 rounded-full p-2.5 text-slate-500 hover:text-rose-500">
                <Trash2 size={17} />
            </button>
            <button aria-label={`${t("favoriteCity")} ${city.name}`} aria-pressed={favorite} onClick={() => onToggle(item)}
                className="absolute right-3 top-3 rtl:right-auto rtl:left-3 rounded-full p-2.5 text-slate-400 hover:bg-rose-50 aria-pressed:text-rose-500">
                <Heart size={20} fill={favorite ? "currentColor" : "none"} />
            </button>
        </article>
    );
}
