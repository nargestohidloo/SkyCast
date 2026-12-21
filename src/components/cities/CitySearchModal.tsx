"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MapPin, X } from "lucide-react";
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
                // ابتدا مختصات مکان را پیدا می‌کنیم، سپس آب‌وهوای همان نقطه را می‌گیریم.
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
            className="m-auto w-11/12 max-w-md rounded-3xl bg-white p-0 text-blue-950 shadow-xl backdrop:bg-blue-950/40 backdrop:backdrop-blur-sm"
        >
            <div className="space-y-5 p-5">
                <div className="flex items-center gap-3">
                    <MapPin className="shrink-0 text-blue-600" />
                    <h2 id="location-title" className="flex-1 wrap-anywhere text-lg font-semibold">
                        {result?.city.name ?? (typeof query === "string" ? query : query.name)}
                    </h2>
                    <button onClick={onClose} aria-label={t("close")} className="rounded-full p-2 hover:bg-blue-50">
                        <X size={20} />
                    </button>
                </div>

                <div aria-live="polite">
                    {result && current ? (
                        <>
                            <div className="flex items-center justify-between gap-3 rounded-2xl bg-linear-to-br from-blue-700 to-sky-500 p-5 text-white">
                                <div>
                                    <p className="text-sm text-blue-50">{result.city.country}</p>
                                    <p className="text-4xl font-semibold">{fmt.number(fmt.temp(current.temperature_2m))}{fmt.degree}</p>
                                    <p className="text-sm">{t("feelsLike")} {fmt.number(fmt.temp(current.apparent_temperature))}{fmt.degree}</p>
                                </div>
                                <result.WeatherIcon size={56} strokeWidth={1.5} />
                            </div>
                            <dl className="mt-4 grid grid-cols-2 gap-3 wrap-anywhere text-sm [&_dt]:text-slate-500 [&_dd]:text-end">
                                <dt>{t("humidity")}</dt><dd>{fmt.number(current.relative_humidity_2m, 0)}%</dd>
                                <dt>{t("windSpeed")}</dt><dd>{fmt.wind(current.wind_speed_10m)}</dd>
                                <dt>{t("timeZone")}</dt><dd>{result.timezone}</dd>
                                <dt>{t("coordinates")}</dt>
                                <dd>{fmt.number(result.city.latitude, 2)}, {fmt.number(result.city.longitude, 2)}</dd>
                            </dl>
                        </>
                    ) : (
                        <p className="text-sm text-slate-600">{message}</p>
                    )}
                </div>
                {result && (
                    <Link
                        href={`/${locale}/cities/${result.city.id}?name=${encodeURIComponent(result.city.name)}&country=${encodeURIComponent(result.city.country)}&lat=${result.city.latitude}&lon=${result.city.longitude}`}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        {t("seeMore")}
                    </Link>
                )}
            </div>
        </dialog>
    );
}
