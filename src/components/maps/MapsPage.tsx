"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createElement } from "react";
import { CloudSun, Locate, MapPin, RotateCw } from "lucide-react";
import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import MainLayout from "@/components/layout/MainLayout";
import { usePreferences, type Metric } from "@/hooks/usePreferences";
import { getWeatherIcon } from "@/hooks/useWeather";
import { getWeather, searchCities } from "@/services/weather";
import type { City, WeatherApiData } from "@/types/types";
import WeatherMap from "./WeatherMap";
import MapToolbar from "./MapToolbar";
import { useLocale } from "@/i18n/LocaleProvider";
import { storageKey, useAccount } from "@/components/account/AccountProvider";

export default function MapsPage() {
    const fmt = useWeatherFormat();
    const { t, locale } = useLocale();
    const settings = usePreferences();
    const userId = useAccount()?.id;
    const activeCityKey = storageKey("skycast.activeCity", userId);
    const [selected, setSelected] = useState<City>();

    useEffect(() => {
        const readCity = (key: string): City | null => {
            try {
                const raw = localStorage.getItem(key);
                if (!raw) return null;
                const parsed = JSON.parse(raw) as City;
                return typeof parsed.name === "string" &&
                    typeof parsed.latitude === "number" &&
                    typeof parsed.longitude === "number" ? parsed : null;
            } catch {
                return null;
            }
        };

        // Prefer the active Home city so Maps opens at the same location.
        const syncHomeCity = () => {
            const homeCity = readCity(activeCityKey);
            if (homeCity) {
                setSelected(homeCity);
                return;
            }

            const previousMapCity = readCity("skycast-map-selected-location");
            if (previousMapCity) setSelected(previousMapCity);
        };

        // Defer the initial browser-storage sync until after the effect has run.
        const initialSync = window.setTimeout(syncHomeCity, 0);
        window.addEventListener("skycast.activeCity.changed", syncHomeCity);
        window.addEventListener("storage", syncHomeCity);
        return () => {
            window.clearTimeout(initialSync);
            window.removeEventListener("skycast.activeCity.changed", syncHomeCity);
            window.removeEventListener("storage", syncHomeCity);
        };
    }, [activeCityKey]);

    useEffect(() => {
        if (!selected) return;
        localStorage.setItem("skycast-map-selected-location", JSON.stringify(selected));
    }, [selected]);
    const [layer, setLayer] = useState<Metric>();
    const [query, setQuery] = useState("");
    const [message, setMessage] = useState("");
    const [locating, setLocating] = useState(false);
    const [weatherRetry, setWeatherRetry] = useState(0);
    const [searchResults, setSearchResults] = useState<City[]>([]);
    const [result, setResult] = useState<{ city: City; data?: WeatherApiData }>();
    const request = useRef(0);
    const city = selected ?? settings.home;
    const isCurrentLocation = city.id === -1;
    const cityName = isCurrentLocation ? t("yourLocation") : city.name;
    const cityCountry = isCurrentLocation ? t("currentLocation") : city.country;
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
    }, [city, weatherRetry]);

    function useMyLocation() {
        const requestId = ++request.current;
        setLocating(true);
        setSelected(undefined);
        setQuery("");
        setSearchResults([]);
        setMessage("");

        if (!navigator.geolocation) {
            setMessage(t("geolocationUnsupported"));
            setLocating(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            position => {
                if (requestId !== request.current) return;
                const location: City = {
                    id: -1,
                    name: t("yourLocation"),
                    country: t("currentLocation"),
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                };
                setSelected(location);
                setLocating(false);
            },
            () => {
                if (requestId !== request.current) return;
                setMessage(t("locationUnavailable"));
                setLocating(false);
            },
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
        );
    }

    const selectCity = useCallback((location: City) => {
        request.current++;
        setLocating(false);
        setMessage("");
        setSearchResults([]);
        setQuery(location.name);
        setSelected(location);
    }, []);

    async function handleSearch() {
        if (!query.trim()) return;
        const id = ++request.current;
        setLocating(false);
        setMessage(t("searching"));
        try {
            const matches = await searchCities(query.trim(), locale);
            if (id !== request.current) return;
            setSearchResults(matches);

            // If the search has an exact city-name match, select it immediately.
            // Ambiguous or partial searches keep the result list so the user can choose.
            const normalizedQuery = query.trim().toLocaleLowerCase();
            const exactMatch = matches.find(
                location => location.name.trim().toLocaleLowerCase() === normalizedQuery
            );

            if (exactMatch) {
                setSelected(exactMatch);
                setMessage("");
            } else {
                setMessage(matches.length ? t("selectCityResults") : t("noMatchingCity"));
            }
        } catch {
            if (id === request.current) setMessage(t("searchUnavailable"));
        }
    }

    return (
        <MainLayout searchQuery={query} setSearchQuery={setQuery} handleSearch={handleSearch}>
            <div className="maps-page-shell rounded-3xl border border-[#d9e5f3] bg-[#f5f8fc] p-3 font-sans text-[#182b45] shadow-[0_18px_50px_rgba(37,66,103,0.07)] sm:p-4 lg:p-5 dark:border-[#2b405b] dark:bg-[#101c2d] dark:text-[#e8f0fc] [&_button]:cursor-pointer">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#dce6f1] pb-4 dark:border-[#2b405b]">
                    <div>
                        <div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-2xl border border-[#d8e5f4] bg-white text-[#426b9e] shadow-sm dark:border-[#344b68] dark:bg-[#1a2a40] dark:text-[#a8c9f4]"><MapPin size={20} strokeWidth={1.8} /></span><div><h1 className="text-xl font-semibold tracking-tight text-[#172b46] dark:text-[#f0f5ff]">{t("weatherMap")}</h1><p className="mt-1 text-sm text-[#687b94] dark:text-[#a9bbd3]">{t("searchOrSelectMap")}</p></div></div>
                        
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <button type="button" onClick={useMyLocation} disabled={locating}
                            className="flex items-center gap-2 rounded-xl border border-[#d5e2f1] bg-white px-3 py-2.5 text-xs font-semibold text-[#355b87] shadow-sm transition hover:border-blue-300 hover:bg-blue-50 disabled:cursor-wait disabled:opacity-60 dark:border-[#344b68] dark:bg-[#1a2a40] dark:text-[#c6dcf7] dark:hover:bg-[#263b55] sm:text-sm">
                            <Locate size={16} className={locating ? "animate-pulse" : ""} />
                            {locating ? t("locating") : t("useMyLocation")}
                        </button>
                        <div className="flex flex-wrap items-center gap-2">

                        <MapToolbar metric={metric} onChange={setLayer} />
                    </div>
                    </div>
                </div>
                <p role="status" className="mb-3 text-sm text-blue-700 empty:hidden dark:text-blue-300">{message}</p>
                {result?.city === city && !result.data && <p role="alert" className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200">
                    {t("weatherUnavailable")}
                    <button type="button" onClick={() => setWeatherRetry(value => value + 1)} className="ms-1 font-semibold underline underline-offset-2">{t("refreshWeather")}</button>
                </p>}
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
                <div className="grid items-stretch gap-3 xl:grid-cols-[minmax(0,1fr)_280px]">
                    <WeatherMap city={city} label={label} zoom={settings.zoom} onSelect={selectCity}
                        onHome={() => selectCity({ ...settings.home })} />
                    <aside aria-live="polite" className="maps-info-rail grid min-h-0 content-start gap-3 xl:h-[65dvh] xl:grid-rows-[auto_auto] xl:overflow-y-auto xl:pe-1">
                        <div className="maps-weather-card relative isolate flex flex-col justify-start overflow-hidden rounded-[22px] border border-[#d8e5f4] bg-gradient-to-br from-white via-white to-[#f0f6ff] p-3 text-[#172b46] shadow-[0_8px_22px_rgba(33,75,130,0.06)] sm:p-3.5 dark:border-[#304762] dark:bg-gradient-to-br dark:from-[#1b2c43] dark:via-[#17263a] dark:to-[#142238] dark:text-[#edf4ff] dark:shadow-black/25">
                            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 -z-10 size-44 rounded-full bg-sky-400/15 blur-2xl dark:bg-blue-400/15" />
                            <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 left-8 -z-10 size-36 rounded-full bg-indigo-400/10 blur-2xl dark:bg-indigo-400/10" />
                            <div className="flex items-center gap-3">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#e7f1ff] to-[#dceaff] !text-[#3569aa] ring-1 ring-blue-200/70 dark:from-blue-400/20 dark:to-indigo-400/15 dark:!text-[#c7e2ff] dark:ring-blue-300/15 [&_svg]:!text-current">
                                    <MapPin size={19} strokeWidth={2} />
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="mb-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#7890ad] dark:text-[#91a9c7]">{t("yourLocation")}</p>
                                    <h2 className="truncate text-[15px] font-semibold tracking-tight text-[#1b3555] dark:text-[#f1f6ff]">{cityName}</h2>
                                    <p className="mt-0.5 truncate text-[10px] font-medium text-[#8293a8] dark:text-[#9aacc4]">{cityCountry && cityCountry + " · "}{fmt.number(city.latitude, 2)}, {fmt.number(city.longitude, 2)}</p>
                                </div>
                                <button aria-label={t("refreshWeather")} className="maps-refresh-button flex size-9 shrink-0 items-center justify-center rounded-full border border-[#dce7f4] bg-white/80 text-[#7188a5] shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 dark:border-[#3a506b] dark:bg-[#223650] dark:text-[#a9bbd2] dark:hover:border-blue-400/50 dark:hover:bg-blue-400/10 dark:hover:text-blue-200" onClick={() => selectCity({ ...city })}><RotateCw size={15} /></button>
                            </div>
                            {current ? (
                                <div className="mt-3 flex items-center justify-between gap-3 rounded-[16px] border border-[#e1ebf7] bg-white/75 px-3 py-2.5 shadow-[0_3px_12px_rgba(44,78,120,0.04)] dark:border-[#344b67] dark:bg-[#20334b]/80">
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#8294aa] dark:text-[#9aadc6]">{metric === "temperature_2m" ? t("temperature") : metric === "relative_humidity_2m" ? t("humidity") : t("wind")}</p>
                                        <p className="mt-0.5 text-[27px] font-bold leading-none tracking-tight tabular-nums text-[#172f50] dark:text-white">{label}</p>
                                    </div>
                                    <span className="flex size-[52px] shrink-0 items-center justify-center rounded-[15px] bg-gradient-to-br from-[#e4efff] via-[#eaf5ff] to-[#e9eaff] text-[#4779bc] ring-1 ring-blue-200/60 dark:from-blue-400/15 dark:via-sky-400/10 dark:to-indigo-400/15 dark:text-blue-200 dark:ring-blue-300/10">
                                        {createElement(getWeatherIcon(current.weather_code, current.is_day), { size: 28, strokeWidth: 1.7, className: "text-[#4779bc] dark:!text-[#d9edff]", color: "currentColor", stroke: "currentColor" })}
                                    </span>
                                </div>
                            ) : result?.city === city ? (
                                <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">{t("weatherUnavailable")}</p>
                            ) : (
                                <div role="status" aria-label={t("fetchingWeather")} className="mt-4 animate-pulse">
                                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-4 dark:bg-slate-800/80">
                                        <div className="space-y-3">
                                            <div className="h-3 w-24 rounded bg-slate-200 dark:bg-slate-700" />
                                            <div className="h-8 w-32 rounded bg-slate-200 dark:bg-slate-700" />
                                        </div>
                                        <div className="size-14 rounded-2xl bg-blue-100 dark:bg-blue-400/10" />
                                    </div>
                                </div>
                            )}
                        </div>
                        {current && data && (
                            <div className="maps-conditions-card flex min-h-0 flex-col justify-start rounded-[20px] border border-[#dce6f1] bg-white px-3 py-2.5 shadow-[0_6px_18px_rgba(33,62,99,0.04)] dark:border-[#30445e] dark:bg-[#17263a] dark:shadow-black/20">
                                <div className="flex min-w-0 items-center gap-2.5">
                                    <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#e1e9f2] bg-[#f4f7fb] text-[#587493] dark:border-[#344a65] dark:bg-[#20334c] dark:text-[#b6c9e2]"><CloudSun size={17} strokeWidth={1.8} /></span>
                                    <h3 className="min-w-0 text-sm font-semibold leading-5 text-slate-900 dark:text-slate-100">{t("currentConditions")}</h3>
                                </div>
                                <dl className="maps-current-conditions mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-0 text-[13px] leading-5 [&_dt]:min-w-0 [&_dt]:border-b [&_dt]:border-[#edf1f6] [&_dt]:py-1.5 [&_dd]:min-w-0 [&_dd]:border-b [&_dd]:border-[#edf1f6] [&_dd]:py-1.5 [&_dd]:whitespace-nowrap [&_dd]:text-end [&_dd]:font-semibold [&_dd]:tabular-nums [&_dd]:text-[#1b3555] [&_dt]:text-[#71839a] dark:[&_dt]:border-[#2a3e57] dark:[&_dd]:border-[#2a3e57] dark:[&_dd]:!text-[#f1f5fc] dark:[&_dt]:!text-[#aebfd5]">
                                    <dt>{t("temperature")}</dt><dd>{fmt.number(fmt.temp(current.temperature_2m))}{fmt.degree}</dd>
                                    <dt>{t("feelsLike")}</dt><dd>{fmt.number(fmt.temp(current.apparent_temperature))}{fmt.degree}</dd>
                                    <dt>{t("humidity")}</dt><dd>{fmt.number(current.relative_humidity_2m, 0)}%</dd>
                                    <dt>{t("wind")}</dt><dd>{fmt.wind(current.wind_speed_10m)}</dd>
                                    <dt>{t("high")} / {t("low")}</dt><dd>{fmt.number(fmt.temp(data.daily.temperature_2m_max[0]))}° / {fmt.number(fmt.temp(data.daily.temperature_2m_min[0]))}°</dd>
                                    <dt>{t("uvIndex")}</dt><dd>{fmt.number(data.daily.uv_index_max[0], 1)}</dd>
                                    <dt>{t("precipitation")}</dt><dd>{data.daily.precipitation_sum?.[0] != null ? `${fmt.number(data.daily.precipitation_sum[0], 1)} ${fmt.depth}` : "—"}</dd>
                                    <dt>{t("sunrise")} / {t("sunset")}</dt><dd dir="ltr">{[data.daily.sunrise[0], data.daily.sunset[0]].map(value => fmt.time(value)).join(" / ")}</dd>
                                </dl>
                                
                            </div>
                        )}
                    </aside>
                </div>
            </div>
        </MainLayout>
    );
}
