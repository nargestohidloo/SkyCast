"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createElement } from "react";
import { MapPin, RotateCw } from "lucide-react";
import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import MainLayout from "@/components/layout/MainLayout";
import { usePreferences, type Metric } from "@/hooks/usePreferences";
import { getWeatherIcon } from "@/hooks/useWeather";
import { getWeather, searchCities } from "@/services/weather";
import type { City, WeatherApiData } from "@/types/types";
import WeatherMap from "./WeatherMap";
import MapToolbar from "./MapToolbar";
import { useLocale } from "@/i18n/LocaleProvider";

export default function MapsPage() {
    const fmt = useWeatherFormat();
    const { t } = useLocale();
    const settings = usePreferences();
    const [selected, setSelected] = useState<City>();
    const [layer, setLayer] = useState<Metric>();
    const [query, setQuery] = useState("");
    const [message, setMessage] = useState("");
    const [searchResults, setSearchResults] = useState<City[]>([]);
    const [result, setResult] = useState<{ city: City; data?: WeatherApiData }>();
    const request = useRef(0);
    const city = selected ?? settings.home;
    const metric = layer ?? settings.metric;
    const data = result?.city === city ? result.data : undefined;
    const current = data?.current;
    const label = !current ? (result?.city === city ? "—" : "…")
        : metric === "temperature_2m" ? fmt.number(fmt.temp(current.temperature_2m)) + fmt.degree
        : metric === "wind_speed_10m" ? fmt.wind(current.wind_speed_10m)
        : fmt.number(current.relative_humidity_2m, 0) + "%";

    useEffect(() => {
        let active = true;
        getWeather(city.latitude, city.longitude)
            .then(data => { if (active) setResult({ city, data }); })
            .catch(() => { if (active) setResult({ city }); });
        return () => { active = false; };
    }, [city]);

    useEffect(() => {
        let active = true;
        const requestId = request.current;

        if (!navigator.geolocation) {
            queueMicrotask(() => {
                if (active) setMessage(t("geolocationUnsupported"));
            });
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                if (!active || requestId !== request.current) return;

                const location: City = {
                    id: -1,
                    name: t("yourLocation"),
                    country: t("currentLocation"),
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                };

                setSelected(location);
                setQuery("");
                setSearchResults([]);
                setMessage("");
            },
            () => {
                if (!active || requestId !== request.current) return;
                setMessage(t("locationUnavailable"));
            },
            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 300000,
            }
        );

        return () => {
            active = false;
        };
    }, [t]);

    const selectCity = useCallback((location: City) => {
        request.current++;
        setMessage("");
        setSearchResults([]);
        setQuery(location.name);
        setSelected(location);
    }, []);

    async function handleSearch() {
        if (!query.trim()) return;
        const id = ++request.current;
        setMessage(t("searching"));
        try {
            const matches = await searchCities(query.trim());
            if (id !== request.current) return;
            setSearchResults(matches);
            setMessage(matches.length ? t("selectCityResults") : t("noMatchingCity"));
        } catch {
            if (id === request.current) setMessage(t("searchUnavailable"));
        }
    }

    return (
        <MainLayout searchQuery={query} setSearchQuery={setQuery} handleSearch={handleSearch}>
            <div className="rounded-3xl bg-gradient-to-br from-[#f7faff] via-[#edf4ff] to-[#e4efff] p-3 font-sans text-[var(--ink)] shadow-sm sm:p-5 dark:from-[#14243a] dark:via-[#172b45] dark:to-[#1c3554] [&_button]:cursor-pointer">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">{t("weatherMap")}</h1>
                        <p className="mt-1 text-sm text-slate-600">{t("searchOrSelectMap")}</p>
                    </div>
                    <MapToolbar metric={metric} onChange={setLayer} />
                </div>
                <p role="status" className="mb-3 text-sm text-blue-700 empty:hidden">{message}</p>
                {searchResults.length > 0 && (
                    <div className="mb-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {searchResults.map((location, index) => (
                            <button
                                key={`${location.id}-${location.latitude}-${location.longitude}-${index}`}
                                onClick={() => selectCity(location)}
                                className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-3.5 text-start shadow-sm shadow-slate-200/40 transition duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md hover:shadow-blue-500/10 dark:border-slate-700 dark:bg-slate-900/90 dark:shadow-black/10 dark:hover:border-blue-400/50"
                            >
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-sky-50 text-blue-600 transition group-hover:from-blue-600 group-hover:to-sky-500 group-hover:text-white dark:from-blue-400/15 dark:to-sky-400/10 dark:text-blue-300 dark:group-hover:from-blue-500 dark:group-hover:to-sky-500 dark:group-hover:text-white">
                                    <MapPin size={18} strokeWidth={2.1} />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate font-semibold text-slate-800 dark:text-slate-100">{location.name}</span>
                                    <span className="mt-1 block truncate text-xs text-slate-500 dark:text-slate-400">
                                        {location.country || t("unknownCountry")} · {fmt.number(location.latitude, 2)}, {fmt.number(location.longitude, 2)}
                                    </span>
                                </span>
                                <span className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-500 dark:text-slate-600">↗</span>
                            </button>
                        ))}
                    </div>
                )}
                <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
                    <WeatherMap city={city} label={label} zoom={settings.zoom} onSelect={selectCity}
                        onHome={() => selectCity({ ...settings.home })} />
                    <aside aria-live="polite" className="space-y-4">
                        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-[#f7fbff] via-[#edf4ff] to-[#e3edfc] p-5 text-[#183454] shadow-[0_8px_30px_rgba(70,120,190,0.10)] dark:border-[#344b66] dark:from-[#17283d] dark:via-[#1b3049] dark:to-[#203b58] dark:text-[#e5eefb]">
                            <div className="flex items-center gap-2">
                                <MapPin className="shrink-0" size={18} />
                                <h2 className="flex-1 truncate text-lg font-semibold">{city.name}</h2>
                                <button aria-label={t("refreshWeather")} className="maps-refresh-button rounded-full p-2 transition-colors" onClick={() => selectCity({ ...city })}><RotateCw size={16} /></button>
                            </div>
                            <p className="mt-1 text-xs text-slate-500">{city.country && city.country + " · "}{fmt.number(city.latitude, 2)}, {fmt.number(city.longitude, 2)}</p>
                            {current ? (
                                <div className="mt-7 flex items-end justify-between">
                                    <div>
                                        <p className="text-sm text-slate-500 dark:text-[#c5d8f2]">{metric === "temperature_2m" ? t("temperature") : metric === "relative_humidity_2m" ? t("humidity") : t("wind")}</p>
                                        <p className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{label}</p>
                                    </div>
                                    {createElement(getWeatherIcon(current.weather_code, current.is_day), { size: 46 })}
                                </div>
                            ) : result?.city === city ? (
    <p className="mt-5 text-sm">{t("weatherUnavailable")}</p>
) : (
    <div role="status" aria-label={t("fetchingWeather")} className="mt-7 animate-pulse">
        <div className="flex items-end justify-between">
            <div className="space-y-3">
                <div className="h-4 w-24 rounded-md bg-blue-200/80 dark:bg-slate-600" />
                <div className="h-10 w-32 rounded-lg bg-blue-200/80 dark:bg-slate-600" />
            </div>
            <div className="size-12 rounded-full bg-blue-200/80 dark:bg-slate-600" />
        </div>
        <div className="mt-6 h-3 w-36 rounded-md bg-blue-200/60 dark:bg-slate-700" />
    </div>
)}
                        </div>
                        {current && data && (
                            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/30 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/10">
                                <div className="flex items-center gap-2">
                                    <span className="flex size-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"><RotateCw size={15} /></span>
                                    <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t("currentConditions")}</h3>
                                </div>
                                <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 text-sm [&_dd]:text-end [&_dd]:font-semibold [&_dt]:text-slate-500 dark:[&_dd]:text-slate-100 dark:[&_dt]:text-slate-400">
                                    <dt>{t("temperature")}</dt><dd>{fmt.number(fmt.temp(current.temperature_2m))}{fmt.degree}</dd>
                                    <dt>{t("feelsLike")}</dt><dd>{fmt.number(fmt.temp(current.apparent_temperature))}{fmt.degree}</dd>
                                    <dt>{t("humidity")}</dt><dd>{fmt.number(current.relative_humidity_2m, 0)}%</dd>
                                    <dt>{t("wind")}</dt><dd>{fmt.wind(current.wind_speed_10m)}</dd>
                                    <dt>{t("high")} / {t("low")}</dt><dd>{fmt.number(fmt.temp(data.daily.temperature_2m_max[0]))}° / {fmt.number(fmt.temp(data.daily.temperature_2m_min[0]))}°</dd>
                                </dl>
                                <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">{t("localTime")} · {new Date(current.time).toLocaleDateString(fmt.locale, { year: "numeric", month: "short", day: "numeric" }) + " " + fmt.time(current.time)}</p>
                            </div>
                        )}
                    </aside>
                </div>
            </div>
        </MainLayout>
    );
}

