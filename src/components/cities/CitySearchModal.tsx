"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MapPin, X, Droplets, Wind, Clock3, Globe2 } from "lucide-react";
import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import { getWeatherIcon } from "@/hooks/useWeather";
import { getWeather, searchCities } from "@/services/weather";
import type { City, CityWeatherData } from "@/types/types";
import { useLocale } from "@/i18n/LocaleProvider";

interface CitySearchModalProps {
    query: string | City;
    onViewed: (city: City) => void;
    onClose: () => void;
}

export default function CitySearchModal({ query, onClose, onViewed }: CitySearchModalProps) {
    const fmt = useWeatherFormat();
    const { t, locale } = useLocale();
    const dialog = useRef<HTMLDialogElement>(null);
    const [result, setResult] = useState<(CityWeatherData & {
        WeatherIcon: ReturnType<typeof getWeatherIcon>;
    }) | null>(null);
    const [message, setMessage] = useState(t("searching"));

    useEffect(() => {
        const modal = dialog.current;
        modal?.showModal();
        let closed = false;

        async function loadCity() {
            try {
                let city: City | undefined;
                if (typeof query === "string") {
                    const cities = await searchCities(query);
                    if (closed) return;
                    city = cities.find(item => item.name.toLowerCase() === query.toLowerCase()) ?? cities[0];
                } else {
                    city = query;
                }
                if (!city) {
                    setMessage(t("noMatchingLocation"));
                    return;
                }

                const weather = await getWeather(city.latitude, city.longitude);
                if (closed) return;
                const { weather_code, is_day } = weather.current;
                setResult({ ...weather, city, WeatherIcon: getWeatherIcon(weather_code, is_day) });
                onViewed(city);
            } catch {
                if (!closed) setMessage(t("weatherLoadFailed"));
            }
        }

        loadCity();
        return () => {
            closed = true;
            modal?.close();
        };
    }, [query, onViewed, t]);

    const current = result?.current;

    return (
        <dialog
            ref={dialog}
            aria-labelledby="location-title"
            onCancel={onClose}
            onClick={event => {
                if (event.target === event.currentTarget) onClose();
            }}
            className="m-auto w-[calc(100%-2rem)] max-w-[420px] overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-0 text-slate-900 shadow-[0_24px_80px_rgba(15,35,65,0.24)] backdrop:bg-slate-950/55 backdrop:backdrop-blur-sm dark:border-slate-700 dark:bg-[#142238] dark:text-slate-100 dark:shadow-black/50"
        >
            <div className="p-5 sm:p-6">
                <div className="mb-5 flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-400/10 dark:text-blue-300">
                        <MapPin size={19} strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0 flex-1">
                        <h2 id="location-title" className="truncate text-lg font-semibold tracking-tight">
                            {result?.city.name ?? (typeof query === "string" ? query : query.name)}
                        </h2>
                        {result?.city.country && <p className="mt-0.5 truncate text-sm text-slate-500 dark:text-slate-400">{result.city.country}</p>}
                    </div>
                    <button onClick={onClose} aria-label={t("close")} className="flex size-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white">
                        <X size={19} />
                    </button>
                </div>

                <div aria-live="polite">
                    {result && current ? (
                        <>
                            <div className="relative overflow-hidden rounded-[22px] border border-blue-100 bg-gradient-to-br from-[#f2f7ff] via-[#edf5ff] to-[#e8f3ff] p-4 dark:border-blue-300/10 dark:from-[#1c3553] dark:via-[#1a304b] dark:to-[#192b43] sm:p-5">
                                <div className="pointer-events-none absolute -right-8 -top-10 size-36 rounded-full bg-blue-300/20 blur-3xl dark:bg-sky-400/10" />
                                <div className="relative flex items-center justify-between gap-4">
                                    <div className="min-w-0">
                                        <p className="text-xs font-medium text-slate-500 dark:text-slate-300">{result.city.country}</p>
                                        <p className="mt-1 text-[40px] font-semibold leading-none tracking-tight text-slate-900 dark:text-white">
                                            {fmt.number(fmt.temp(current.temperature_2m))}{fmt.degree}
                                        </p>
                                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                                            {t("feelsLike")} {fmt.number(fmt.temp(current.apparent_temperature))}{fmt.degree}
                                        </p>
                                    </div>
                                    <span className="flex size-[68px] shrink-0 items-center justify-center rounded-[20px] bg-white/75 text-blue-600 shadow-sm ring-1 ring-white/80 dark:bg-white/10 dark:text-blue-200 dark:ring-white/10">
                                        <result.WeatherIcon size={39} strokeWidth={1.6} />
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-2.5">
                                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-3 dark:border-slate-700 dark:bg-slate-900/45">
                                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                                        <Droplets size={15} className="text-blue-500" />
                                        <span className="text-xs">{t("humidity")}</span>
                                    </div>
                                    <p className="mt-1.5 text-sm font-semibold tabular-nums">{fmt.number(current.relative_humidity_2m, 0)}%</p>
                                </div>
                                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-3 dark:border-slate-700 dark:bg-slate-900/45">
                                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                                        <Wind size={15} className="text-blue-500" />
                                        <span className="text-xs">{t("windSpeed")}</span>
                                    </div>
                                    <p className="mt-1.5 text-sm font-semibold tabular-nums">{fmt.wind(current.wind_speed_10m)}</p>
                                </div>
                            </div>

                            <div className="mt-3 divide-y divide-slate-100 rounded-2xl border border-slate-200/80 px-3.5 dark:divide-slate-800 dark:border-slate-700">
                                <div className="flex items-center justify-between gap-3 py-3 text-xs">
                                    <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400"><Clock3 size={14} />{t("timeZone")}</span>
                                    <span className="max-w-[58%] truncate text-end font-medium text-slate-700 dark:text-slate-200">{result.timezone}</span>
                                </div>
                                <div className="flex items-center justify-between gap-3 py-3 text-xs">
                                    <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400"><Globe2 size={14} />{t("coordinates")}</span>
                                    <span className="font-medium tabular-nums text-slate-700 dark:text-slate-200" dir="ltr">{fmt.number(result.city.latitude, 2)}, {fmt.number(result.city.longitude, 2)}</span>
                                </div>
                            </div>
                        </>
                    ) : (
                        <p className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-5 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">{message}</p>
                    )}
                </div>

                {result && (
                    <Link
                        href={`/${locale}/cities/${result.city.id}?name=${encodeURIComponent(result.city.name)}&country=${encodeURIComponent(result.city.country)}&lat=${result.city.latitude}&lon=${result.city.longitude}`}
                        className="mt-5 flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/15 transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                    >
                        {t("seeMore")}
                    </Link>
                )}
            </div>
        </dialog>
    );
}
