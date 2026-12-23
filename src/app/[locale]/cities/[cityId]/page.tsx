"use client";

import { createElement, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { storageKey, useAccount } from "@/components/account/AccountProvider";
import { usePreferences } from "@/hooks/usePreferences";
import { ArrowLeft, Clock3, Droplets, Gauge, MapPin, RefreshCw, Sunrise, Sunset, Thermometer, Wind } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { getAirQuality, getWeather } from "@/services/weather";
import { getWeatherIcon } from "@/hooks/useWeather";
import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import { useLocale } from "@/i18n/LocaleProvider";
import type { AirQuality, City, WeatherApiData } from "@/types/types";

const cities = {
    "1": { name: "Tehran", country: "Iran", latitude: 35.6892, longitude: 51.3890 },
    "2": { name: "London", country: "United Kingdom", latitude: 51.5072, longitude: -0.1276 },
    "3": { name: "Dubai", country: "United Arab Emirates", latitude: 25.2048, longitude: 55.2708 },
    "4": { name: "Seoul", country: "South Korea", latitude: 37.5665, longitude: 126.9780 },
} as const;

function getCondition(code: number, text: (english: string, persian: string) => string) {
    if (code === 0) return text("Clear sky", "آسمان صاف");
    if (code === 1) return text("Mainly clear", "عمدتاً صاف");
    if (code === 2) return text("Partly cloudy", "نیمه‌ابری");
    if (code === 3) return text("Overcast", "ابری");
    if ([45, 48].includes(code)) return text("Foggy", "مه‌آلود");
    if ([51, 53, 55, 56, 57].includes(code)) return text("Drizzle", "نم‌نم باران");
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return text("Rain", "بارانی");
    if ([71, 73, 75, 77, 85, 86].includes(code)) return text("Snow", "برفی");
    if ([95, 96, 99].includes(code)) return text("Thunderstorm", "رعدوبرق");
    return text("Weather conditions", "شرایط آب‌وهوا");
}

export default function PopularCityDetailsPage() {
    const params = useParams<{ cityId: string }>();
    const searchParams = useSearchParams();
    const { locale, text, t } = useLocale();
    const userId = useAccount()?.id;
    const { history } = usePreferences();
    const fmt = useWeatherFormat();
    const city = useMemo(() => {
        const name = searchParams.get("name");
        const country = searchParams.get("country");
        const latitude = Number(searchParams.get("lat"));
        const longitude = Number(searchParams.get("lon"));
        if (name && Number.isFinite(latitude) && Number.isFinite(longitude)) {
            return { id: Number(params.cityId), name, country: country || text("Unknown country", "کشور نامشخص"), latitude, longitude };
        }
        const popularCity = cities[params.cityId as keyof typeof cities];
        return popularCity ? { id: Number(params.cityId), ...popularCity } : undefined;
    }, [params.cityId, searchParams, text]);
    const [weather, setWeather] = useState<WeatherApiData | null>(null);
    const [air, setAir] = useState<AirQuality | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const load = useCallback(async () => {
        if (!city) {
            setError(text("This city could not be found.", "این شهر پیدا نشد."));
            setLoading(false);
            return;
        }
        setLoading(true);
        setError("");
        const [weatherResult, airResult] = await Promise.allSettled([
            getWeather(city.latitude, city.longitude),
            getAirQuality(city.latitude, city.longitude),
        ]);
        if (weatherResult.status === "fulfilled") {
            setWeather(weatherResult.value);
        } else {
            setError(text("Weather data could not be loaded. Check your connection and try again.", "اطلاعات آب‌وهوا دریافت نشد. اینترنتت رو بررسی کن و دوباره تلاش کن."));
        }
        setAir(airResult.status === "fulfilled" ? airResult.value.current : null);
        setLoading(false);
    }, [city, text]);

    useEffect(() => {
        const timer = setTimeout(() => { void load(); }, 0);
        return () => clearTimeout(timer);
    }, [load]);

    useEffect(() => {
        if (!history || !city || !weather) return;
        try {
            const key = storageKey("recentCities", userId);
            const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
            const recent: City[] = Array.isArray(saved) ? saved : [];
            const viewed: City = {
                id: city.id,
                name: city.name,
                country: city.country,
                latitude: city.latitude,
                longitude: city.longitude,
                visitedAt: Date.now(),
            };
            localStorage.setItem(key, JSON.stringify([viewed, ...recent.filter(item => item.id !== viewed.id)].slice(0, 5)));
        } catch {
            // تاریخچه در صورت در دسترس نبودن فضای ذخیره‌سازی، اختیاری می‌ماند.
        }
    }, [city, weather, history, userId]);

    const displayedCityName = locale === "fa"
        ? ({ Tehran: "تهران", London: "لندن", Dubai: "دبی", Seoul: "سئول" } as Record<string, string>)[city?.name ?? ""] ?? city?.name
        : city?.name;
    const displayedCountryName = locale === "fa"
        ? ({ Iran: "ایران", "United Kingdom": "بریتانیا", "United Arab Emirates": "امارات متحده عربی", "South Korea": "کره جنوبی" } as Record<string, string>)[city?.country ?? ""] ?? city?.country
        : city?.country;

    const metricCards = weather ? [
        { label: text("Feels like", "دمای حسی"), value: `${fmt.number(fmt.temp(weather.current.apparent_temperature))}${fmt.degree}`, icon: Thermometer },
        { label: text("Humidity", "رطوبت"), value: `${fmt.number(weather.current.relative_humidity_2m, 0)}%`, icon: Droplets },
        { label: text("Wind", "سرعت باد"), value: fmt.wind(weather.current.wind_speed_10m), icon: Wind },
        { label: t("windDirection"), value: `${fmt.number(weather.current.wind_direction_10m, 0)}°`, icon: Gauge },
    ] : [];

    if (!city) {
        return (
            <MainLayout>
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                    <h1 className="text-xl font-bold text-slate-900">{t("cityNotFound")}</h1>
                    <Link href={`/${locale}/cities`} className="mt-4 inline-flex text-sm font-semibold text-blue-600 hover:text-blue-800">{t("exploreCities")}</Link>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout headerTitle={displayedCityName} headerSubtitle={displayedCountryName} headerIcon="cities">
            <div className="city-detail-page w-full min-w-0 space-y-5 pb-6 sm:space-y-6 lg:space-y-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Link href={`/${locale}/cities`} className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-300">
                        <ArrowLeft size={16} /> {t("backToCities")}
                    </Link>
                    <button type="button" onClick={() => void load()} disabled={loading} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-60 dark:bg-blue-400/10 dark:text-blue-200 dark:hover:bg-blue-400/15">
                        <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
                        {t("refresh")}
                    </button>
                </div>

                {error && <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"><span>{error}</span><button type="button" onClick={() => void load()} className="font-semibold text-blue-700">{t("tryAgain")}</button></div>}

                {loading && !weather ? (
                    <div className="space-y-4" aria-label={t("loadingCityWeather")} aria-busy="true">
                        <div className="animate-pulse rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8"><div className="flex flex-wrap items-center justify-between gap-6"><div className="space-y-4"><div className="h-4 w-32 rounded bg-slate-200" /><div className="flex items-center gap-4"><div className="h-14 w-14 rounded-full bg-slate-200" /><div className="space-y-2"><div className="h-10 w-32 rounded bg-slate-200" /><div className="h-4 w-28 rounded bg-slate-200" /></div></div></div><div className="w-full space-y-3 rounded-2xl bg-slate-50 p-4 sm:w-56"><div className="h-4 w-full rounded bg-slate-200" /><div className="h-4 w-4/5 rounded bg-slate-200" /><div className="h-4 w-3/4 rounded bg-slate-200" /></div></div></div>
                        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[0, 1, 2, 3].map(item => <div key={item} className="h-24 animate-pulse rounded-2xl border border-slate-100 bg-white p-4"><div className="h-4 w-24 rounded bg-slate-200" /><div className="mt-4 h-6 w-20 rounded bg-slate-200" /></div>)}</div>
                        <div className="rounded-2xl border border-slate-100 bg-white p-5"><div className="mb-5 h-5 w-36 animate-pulse rounded bg-slate-200" /><div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">{[0, 1, 2, 3, 4, 5, 6].map(item => <div key={item} className="h-28 animate-pulse rounded-xl bg-slate-100" />)}</div></div>
                        <div className="grid gap-3 lg:grid-cols-2">{[0, 1].map(item => <div key={item} className="h-48 animate-pulse rounded-2xl border border-slate-100 bg-white p-5"><div className="h-5 w-32 rounded bg-slate-200" /><div className="mt-6 grid grid-cols-2 gap-3">{[0, 1, 2, 3].map(cell => <div key={cell} className="h-20 rounded-xl bg-slate-100" />)}</div></div>)}</div>
                    </div>
                ) : weather ? (
                    <>
                        <section className="city-current-weather-card relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-[#dceeff] via-[#edf6ff] to-[#f8fbff] p-4 shadow-[0_14px_42px_rgba(54,116,190,0.10)] sm:rounded-[30px] sm:p-7 lg:p-8 dark:from-[#142b49] dark:via-[#10233d] dark:to-[#0d1b30] dark:shadow-[0_16px_48px_rgba(0,0,0,0.18)]">
                            <div className="pointer-events-none absolute -end-12 -top-20 size-64 rounded-full bg-blue-300/25 blur-3xl dark:bg-blue-400/10" /><div className="pointer-events-none absolute -bottom-28 start-1/3 size-72 rounded-full bg-sky-300/20 blur-3xl dark:bg-sky-400/10" /><div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center sm:gap-6">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{t("currentWeather")}</p>
                                    <div className="mt-4 flex items-center gap-3 sm:gap-5">
                                        {createElement(getWeatherIcon(weather.current.weather_code, weather.current.is_day), { size: 64, strokeWidth: 1.35, className: "text-blue-600 drop-shadow-[0_8px_18px_rgba(37,99,235,0.18)] dark:text-sky-300 sm:!h-20 sm:!w-20" })}
                                        <div>
                                            <p className="text-5xl font-semibold tracking-[-0.06em] text-[#17385f] tabular-nums dark:text-white sm:text-6xl lg:text-7xl">{fmt.number(fmt.temp(weather.current.temperature_2m))}{fmt.degree}</p>
                                            <p className="mt-1.5 text-sm font-semibold text-blue-700/80 dark:text-sky-200/80">{getCondition(weather.current.weather_code, text)}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full min-w-0 rounded-[20px] bg-white/65 p-3.5 text-[13px] shadow-[inset_0_1px_0_rgba(255,255,255,.75)] backdrop-blur-md sm:w-56 sm:p-4 dark:bg-white/[0.06] dark:shadow-none">
                                    <p className="flex items-center justify-between gap-5 text-slate-500 dark:text-slate-400"><span>{t("todaysHigh")}</span><strong className="font-semibold text-slate-800 dark:text-slate-100">{fmt.number(fmt.temp(weather.daily.temperature_2m_max[0]))}{fmt.degree}</strong></p>
                                    <p className="mt-3 flex items-center justify-between gap-5 text-slate-500 dark:text-slate-400"><span>{t("todaysLow")}</span><strong className="font-semibold text-slate-800 dark:text-slate-100">{fmt.number(fmt.temp(weather.daily.temperature_2m_min[0]))}{fmt.degree}</strong></p>
                                    <p className="mt-3 flex items-center justify-between gap-5 text-slate-500 dark:text-slate-400"><span>{text("Local time", "ساعت محلی")}</span><strong className="font-semibold text-slate-800 dark:text-slate-100">{new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US", { hour: "2-digit", minute: "2-digit", timeZone: weather.timezone }).format(new Date())}</strong></p>
                                </div>
                            </div>
                        </section>

                        <section className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
                            {metricCards.map(item => {
                                const Icon = item.icon;
                                return <article key={item.label} className="city-detail-metric-card rounded-[22px] border-0 bg-white p-4 shadow-[0_8px_28px_rgba(30,64,120,0.055)] transition-all hover:-translate-y-0.5 sm:p-5 dark:bg-[#14243a]"><div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400"><span className="city-detail-icon-tile flex size-8 items-center justify-center rounded-lg"><Icon size={16} /></span>{item.label}</div><p className="mt-3 text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">{item.value}</p></article>;
                            })}
                        </section>

                        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <article className="city-detail-info-card flex items-center gap-3 rounded-[22px] border-0 bg-white px-4 py-4 shadow-[0_8px_28px_rgba(30,64,120,0.05)] dark:bg-[#14243a]">
                                <span className="city-detail-icon-tile flex size-9 shrink-0 items-center justify-center rounded-xl"><Clock3 size={17} /></span>
                                <span className="min-w-0"><span className="block text-xs text-slate-500 dark:text-slate-400">{text("Time zone", "منطقه زمانی")}</span><strong className="mt-1 block truncate text-sm font-medium text-slate-800 dark:text-slate-100">{weather.timezone}</strong></span>
                            </article>
                            <article className="city-detail-info-card flex items-center gap-3 rounded-2xl border bg-white px-4 py-3.5">
                                <span className="city-detail-icon-tile flex size-9 shrink-0 items-center justify-center rounded-xl"><MapPin size={17} /></span>
                                <span className="min-w-0"><span className="block text-xs text-slate-500 dark:text-slate-400">{text("Coordinates", "مختصات")}</span><strong className="mt-1 block text-sm font-medium tabular-nums text-slate-800 dark:text-slate-100">{fmt.number(city.latitude, 2)}, {fmt.number(city.longitude, 2)}</strong></span>
                            </article>
                        </section>

                        <section className="city-detail-forecast-card rounded-[26px] border-0 bg-white p-4 shadow-[0_10px_35px_rgba(30,64,120,0.055)] sm:p-6 dark:bg-[#14243a] dark:shadow-none">
                            <h2 className="mb-4 text-base font-bold text-slate-900">{text("7-day forecast", "پیش‌بینی ۷ روز آینده")}</h2>
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                                {weather.daily.time.map((date, index) => {
                                    const Icon = getWeatherIcon(weather.daily.weather_code[index], 1);
                                    const label = index === 0 ? text("Today", "امروز") : new Date(date + "T12:00:00").toLocaleDateString(fmt.locale, { weekday: "short", timeZone: weather.timezone });
                                    return <article key={date} className="rounded-2xl bg-[#f1f7ff] p-3 text-center dark:bg-[#1b3553]"><p className="text-xs font-semibold text-slate-500">{label}</p><Icon size={24} className="mx-auto my-3 text-blue-500" /><p className="text-sm font-bold text-slate-800">{fmt.number(fmt.temp(weather.daily.temperature_2m_max[index]))}{fmt.degree}</p><p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{fmt.number(fmt.temp(weather.daily.temperature_2m_min[index]))}{fmt.degree}</p><p className="mt-2 text-[10px] text-slate-500">{fmt.number(weather.daily.precipitation_sum?.[index] ?? 0)} {fmt.depth}</p></article>;
                                })}
                            </div>
                        </section>

                        <section className="grid min-w-0 gap-3 sm:gap-4 lg:grid-cols-2">
                            <div className="city-detail-hourly-card rounded-[26px] border-0 bg-white p-4 shadow-[0_10px_35px_rgba(30,64,120,0.055)] sm:p-6 dark:bg-[#14243a] dark:shadow-none">
                                <h2 className="mb-4 text-base font-bold text-slate-900">{t("nextHours")}</h2>
                                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                                    {weather.hourly.time.map((time, index) => ({ time, index })).filter(item => item.time >= weather.current.time).slice(0, 12).filter((_, index) => index % 2 === 0).map(({ time, index }) => (
                                        <div key={time} className="rounded-xl bg-slate-50 px-2 py-3 text-center"><p className="text-[11px] text-slate-500">{fmt.time(time)}</p><p className="mt-2 text-sm font-bold text-slate-800 dark:text-slate-100">{fmt.number(fmt.temp(weather.hourly.temperature_2m[index]))}{fmt.degree}</p><p className="mt-1 text-[10px] text-slate-500">{fmt.number(weather.hourly.wind_speed_10m[index], 0)} km/h</p></div>
                                    ))}
                                </div>
                            </div>
                            <div className="city-sun-air-card rounded-[26px] border-0 bg-white p-4 shadow-[0_10px_35px_rgba(30,64,120,0.055)] sm:p-6 dark:bg-[#14243a] dark:shadow-none">
                                <h2 className="mb-4 text-base font-bold text-slate-900">{t("sunAndAir")}</h2>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="city-sun-air-tile rounded-2xl bg-[#eff6ff] p-3 dark:bg-[#1b3553]"><Sunrise size={18} className="text-blue-600 dark:text-sky-300" /><p className="mt-2 text-xs text-slate-500">{text("Sunrise", "طلوع آفتاب")}</p><p className="mt-1 font-bold text-slate-800 dark:text-slate-100">{fmt.time(weather.daily.sunrise[0])}</p></div>
                                    <div className="city-sun-air-tile rounded-2xl bg-[#eff6ff] p-3 dark:bg-[#1b3553]"><Sunset size={18} className="text-blue-600 dark:text-sky-300" /><p className="mt-2 text-xs text-slate-500">{text("Sunset", "غروب آفتاب")}</p><p className="mt-1 font-bold text-slate-800">{fmt.time(weather.daily.sunset[0])}</p></div>
                                    <div className="city-sun-air-tile rounded-2xl bg-[#eff6ff] p-3 dark:bg-[#1b3553]"><Gauge size={18} className="text-blue-600 dark:text-sky-300" /><p className="mt-2 text-xs text-slate-500">{t("uvIndex")}</p><p className="mt-1 font-bold text-slate-800">{air?.uv_index != null ? fmt.number(air.uv_index, 0) : "—"}</p><p className="mt-1 text-[10px] text-slate-500">{t("current")}</p></div>
                                    <div className="city-sun-air-tile rounded-2xl bg-[#eff6ff] p-3 dark:bg-[#1b3553]"><Droplets size={18} className="text-blue-600 dark:text-sky-300" /><p className="mt-2 text-xs text-slate-500">{t("europeanAqi")}</p><p className="mt-1 font-bold text-slate-800">{air?.european_aqi != null ? fmt.number(air.european_aqi, 0) : "—"}</p><p className="mt-1 text-[10px] text-slate-500">{t("current")}</p></div>
                                </div>
                            </div>
                        </section>
                    </>
                ) : null}
                <div className="flex justify-center pb-4"><Link href={`/${locale}/cities`} className="text-sm font-semibold text-blue-600 transition hover:text-blue-800">{t("exploreAllCities")}</Link></div>
            </div>
        </MainLayout>
    );
}
