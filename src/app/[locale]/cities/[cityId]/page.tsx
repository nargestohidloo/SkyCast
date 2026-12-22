"use client";

import { createElement, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { storageKey, useAccount } from "@/components/account/AccountProvider";
import { usePreferences } from "@/hooks/usePreferences";
import { ArrowLeft, Droplets, Gauge, RefreshCw, Sunrise, Sunset, Thermometer, Wind } from "lucide-react";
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
    return text("Weather conditions", "وضعیت آب‌وهوا");
}

export default function PopularCityDetailsPage() {
    const params = useParams<{ cityId: string }>();
    const searchParams = useSearchParams();
    const { locale, text } = useLocale();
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

    // ثبت شهر در تاریخچه فقط بعد از دریافت موفق آب‌وهوا؛ تکراری‌ها به ابتدای فهرست می‌روند.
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

    const metricCards = weather ? [
        { label: text("Feels like", "دمای حسی"), value: `${fmt.number(fmt.temp(weather.current.apparent_temperature))}${fmt.degree}`, icon: Thermometer },
        { label: text("Humidity", "رطوبت"), value: `${fmt.number(weather.current.relative_humidity_2m, 0)}%`, icon: Droplets },
        { label: text("Wind", "سرعت باد"), value: fmt.wind(weather.current.wind_speed_10m), icon: Wind },
        { label: text("Wind direction", "جهت باد"), value: `${fmt.number(weather.current.wind_direction_10m, 0)}°`, icon: Gauge },
    ] : [];

    if (!city) {
        return (
            <MainLayout>
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                    <h1 className="text-xl font-bold text-slate-900">{text("City not found", "شهر پیدا نشد")}</h1>
                    <Link href={`/${locale}/cities`} className="mt-4 inline-flex text-sm font-semibold text-blue-600 hover:text-blue-800">{text("Explore cities", "گشت‌وگذار بین شهرها")}</Link>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="mx-auto w-full max-w-6xl space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <Link href={`/${locale}/`} className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600">
                            <ArrowLeft size={16} /> {text("Back to Home", "بازگشت به خانه")}
                        </Link>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">SKYCAST · {text("CITY WEATHER", "آب‌وهوای شهر")}</p>
                        <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">{city.name}</h1>
                        <p className="mt-1 text-sm text-slate-500">{city.country}</p>
                    </div>
                    <button type="button" onClick={() => void load()} disabled={loading} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50 disabled:opacity-60">
                        <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
                        {text("Refresh", "به‌روزرسانی")}
                    </button>
                </div>

                {error && <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"><span>{error}</span><button type="button" onClick={() => void load()} className="font-semibold text-blue-700">{text("Try again", "تلاش دوباره")}</button></div>}

                {loading && !weather ? (
                    <div className="space-y-5" aria-label={text("Loading city weather", "در حال بارگذاری آب‌وهوای شهر")} aria-busy="true">
                        <div className="animate-pulse rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8"><div className="flex flex-wrap items-center justify-between gap-6"><div className="space-y-4"><div className="h-4 w-32 rounded bg-slate-200" /><div className="flex items-center gap-4"><div className="h-14 w-14 rounded-full bg-slate-200" /><div className="space-y-2"><div className="h-10 w-32 rounded bg-slate-200" /><div className="h-4 w-28 rounded bg-slate-200" /></div></div></div><div className="w-full space-y-3 rounded-2xl bg-slate-50 p-4 sm:w-56"><div className="h-4 w-full rounded bg-slate-200" /><div className="h-4 w-4/5 rounded bg-slate-200" /><div className="h-4 w-3/4 rounded bg-slate-200" /></div></div></div>
                        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[0, 1, 2, 3].map(item => <div key={item} className="h-24 animate-pulse rounded-2xl border border-slate-100 bg-white p-4"><div className="h-4 w-24 rounded bg-slate-200" /><div className="mt-4 h-6 w-20 rounded bg-slate-200" /></div>)}</div>
                        <div className="rounded-2xl border border-slate-100 bg-white p-5"><div className="mb-5 h-5 w-36 animate-pulse rounded bg-slate-200" /><div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">{[0, 1, 2, 3, 4, 5, 6].map(item => <div key={item} className="h-28 animate-pulse rounded-xl bg-slate-100" />)}</div></div>
                        <div className="grid gap-4 lg:grid-cols-2">{[0, 1].map(item => <div key={item} className="h-48 animate-pulse rounded-2xl border border-slate-100 bg-white p-5"><div className="h-5 w-32 rounded bg-slate-200" /><div className="mt-6 grid grid-cols-2 gap-3">{[0, 1, 2, 3].map(cell => <div key={cell} className="h-20 rounded-xl bg-slate-100" />)}</div></div>)}</div>
                    </div>
                ) : weather ? (
                    <>
                        <section className="city-current-weather-card overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-100 p-5 shadow-sm sm:p-8">
                            <div className="flex flex-wrap items-center justify-between gap-6">
                                <div>
                                    <p className="text-sm font-semibold text-slate-500">{text("Current weather", "وضعیت فعلی هوا")}</p>
                                    <div className="mt-3 flex items-center gap-4">
                                        {createElement(getWeatherIcon(weather.current.weather_code, weather.current.is_day), { size: 54, strokeWidth: 1.5, className: "text-blue-500" })}
                                        <div>
                                            <p className="text-5xl font-bold tracking-tight text-slate-900 tabular-nums">{fmt.number(fmt.temp(weather.current.temperature_2m))}{fmt.degree}</p>
                                            <p className="mt-1 text-sm font-medium text-slate-600">{getCondition(weather.current.weather_code, text)}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="city-current-weather-meta rounded-2xl border border-white/80 bg-white/70 p-4 text-sm text-slate-600">
                                    <p>{text("Today’s high", "بیشینه امروز")}: <strong className="text-slate-900">{fmt.number(fmt.temp(weather.daily.temperature_2m_max[0]))}{fmt.degree}</strong></p>
                                    <p className="mt-2">{text("Today’s low", "کمینه امروز")}: <strong className="text-slate-900">{fmt.number(fmt.temp(weather.daily.temperature_2m_min[0]))}{fmt.degree}</strong></p>
                                    <p className="mt-2">{text("Local time", "ساعت محلی")}: <strong className="text-slate-900">{new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US", { hour: "2-digit", minute: "2-digit", timeZone: weather.timezone }).format(new Date())}</strong></p>
                                </div>
                            </div>
                        </section>

                        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                            {metricCards.map(item => {
                                const Icon = item.icon;
                                return <article key={item.label} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"><div className="flex items-center gap-2 text-xs text-slate-500"><Icon size={16} className="text-blue-500" />{item.label}</div><p className="mt-3 text-lg font-bold text-slate-900 tabular-nums">{item.value}</p></article>;
                            })}
                        </section>

                        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
                            <h2 className="mb-4 text-base font-bold text-slate-900">{text("7-day forecast", "پیش‌بینی ۷ روز آینده")}</h2>
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                                {weather.daily.time.map((date, index) => {
                                    const Icon = getWeatherIcon(weather.daily.weather_code[index], 1);
                                    const label = index === 0 ? text("Today", "امروز") : new Date(date + "T12:00:00").toLocaleDateString(fmt.locale, { weekday: "short", timeZone: weather.timezone });
                                    return <article key={date} className="rounded-xl bg-slate-50 p-3 text-center"><p className="text-xs font-semibold text-slate-500">{label}</p><Icon size={24} className="mx-auto my-3 text-blue-500" /><p className="text-sm font-bold text-slate-800">{fmt.number(fmt.temp(weather.daily.temperature_2m_max[index]))}{fmt.degree}</p><p className="mt-1 text-xs text-slate-400">{fmt.number(fmt.temp(weather.daily.temperature_2m_min[index]))}{fmt.degree}</p><p className="mt-2 text-[10px] text-slate-500">{fmt.number(weather.daily.precipitation_sum?.[index] ?? 0)} {fmt.depth}</p></article>;
                                })}
                            </div>
                        </section>

                        <section className="grid gap-4 lg:grid-cols-2">
                            <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
                                <h2 className="mb-4 text-base font-bold text-slate-900">{text("Next hours", "ساعت‌های آینده")}</h2>
                                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                                    {weather.hourly.time.map((time, index) => ({ time, index })).filter(item => item.time >= weather.current.time).slice(0, 12).filter((_, index) => index % 2 === 0).map(({ time, index }) => (
                                        <div key={time} className="rounded-xl bg-slate-50 px-2 py-3 text-center"><p className="text-[11px] text-slate-500">{fmt.time(time)}</p><p className="mt-2 text-sm font-bold text-slate-800">{fmt.number(fmt.temp(weather.hourly.temperature_2m[index]))}{fmt.degree}</p><p className="mt-1 text-[10px] text-slate-500">{fmt.number(weather.hourly.wind_speed_10m[index], 0)} km/h</p></div>
                                    ))}
                                </div>
                            </div>
                            <div className="city-sun-air-card rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
                                <h2 className="mb-4 text-base font-bold text-slate-900">{text("Sun & air", "خورشید و کیفیت هوا")}</h2>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="city-sun-air-tile rounded-xl bg-amber-50 p-3"><Sunrise size={18} className="text-amber-600" /><p className="mt-2 text-xs text-slate-500">{text("Sunrise", "طلوع آفتاب")}</p><p className="mt-1 font-bold text-slate-800">{fmt.time(weather.daily.sunrise[0])}</p></div>
                                    <div className="city-sun-air-tile rounded-xl bg-orange-50 p-3"><Sunset size={18} className="text-orange-600" /><p className="mt-2 text-xs text-slate-500">{text("Sunset", "غروب آفتاب")}</p><p className="mt-1 font-bold text-slate-800">{fmt.time(weather.daily.sunset[0])}</p></div>
                                    <div className="city-sun-air-tile rounded-xl bg-sky-50 p-3"><Gauge size={18} className="text-sky-600" /><p className="mt-2 text-xs text-slate-500">{text("UV index", "شاخص UV")}</p><p className="mt-1 font-bold text-slate-800">{air?.uv_index != null ? fmt.number(air.uv_index, 0) : "—"}</p><p className="mt-1 text-[10px] text-slate-500">{text("Current", "فعلی")}</p></div>
                                    <div className="city-sun-air-tile rounded-xl bg-emerald-50 p-3"><Droplets size={18} className="text-emerald-600" /><p className="mt-2 text-xs text-slate-500">{text("European AQI", "شاخص کیفیت هوا")}</p><p className="mt-1 font-bold text-slate-800">{air?.european_aqi != null ? fmt.number(air.european_aqi, 0) : "—"}</p><p className="mt-1 text-[10px] text-slate-500">{text("Current", "فعلی")}</p></div>
                                </div>
                            </div>
                        </section>
                    </>
                ) : null}
                <div className="flex justify-center pb-4"><Link href={`/${locale}/cities`} className="text-sm font-semibold text-blue-600 transition hover:text-blue-800">{text("Explore all cities", "دیدن همه شهرها")}</Link></div>
            </div>
        </MainLayout>
    );
}
