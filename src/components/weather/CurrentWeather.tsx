
"use client";
import { useEffect, useRef } from "react";
import { MapPin, Wind, Droplets, Sunrise, Sunset, Search, CloudSun } from "lucide-react";
import Link from "next/link";
import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import { useLocale } from "@/i18n/LocaleProvider";
import type { CurrentWeatherProps } from "@/types/types";

function getWeatherDescription(
    code: number,
    text: (english: string, persian: string) => string,
) {
    switch (code) {
        case 0: return text("Clear sky", "آسمان صاف");
        case 1: return text("Mainly clear", "عمدتاً صاف");
        case 2: return text("Partly cloudy", "نیمه‌ابری");
        case 3: return text("Overcast", "ابری");
        case 45:
        case 48: return text("Foggy", "مه‌آلود");
        case 51:
        case 53:
        case 55: return text("Drizzle", "نم‌نم باران");
        case 56:
        case 57: return text("Freezing drizzle", "باران ریز یخ‌زننده");
        case 61:
        case 63:
        case 65: return text("Rain", "بارانی");
        case 66:
        case 67: return text("Freezing rain", "باران یخ‌زننده");
        case 71:
        case 73:
        case 75:
        case 77: return text("Snow", "برفی");
        case 80:
        case 81:
        case 82: return text("Rain showers", "رگبار باران");
        case 85:
        case 86: return text("Snow showers", "رگبار برف");
        case 95:
        case 96:
        case 99: return text("Thunderstorm", "رعدوبرق");
        default: return text("Weather conditions", "وضعیت آب‌وهوا");
    }
}

export default function CurrentWeather({
    weather,
    daily,
    selectedDay,
    cityName,
    isCityModalOpen,
    setIsCityModalOpen,
    searchQuery,
    setSearchQuery,
    handleSearch,
    WeatherIcon,
    hourly,
    timezone,
    city
}: CurrentWeatherProps) {

    // میانگین : 
    // const selectedDate = daily?.time[selectedDay];
    // const apparentTemperatures = hourly?.time
    //     .map((time, index) => {
    //         if (time.startsWith(selectedDate ?? "")) {
    //             return hourly.apparent_temperature[index];
    //         }

    //         return null;
    //     })
    //     .filter((temp) => temp !== null) ?? [];

    // const averageFeelsLike =
    //     Math.round(
    //         apparentTemperatures.reduce((sum, temp) => sum + temp, 0) /
    //         apparentTemperatures.length
    //     );
    const fmt = useWeatherFormat();
    const { t, text, locale } = useLocale();
    const citySearchRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isCityModalOpen) return;

        const closeOnOutsideClick = (event: PointerEvent) => {
            if (event.target instanceof Node && !citySearchRef.current?.contains(event.target)) {
                setIsCityModalOpen?.(false);
            }
        };

        document.addEventListener("pointerdown", closeOnOutsideClick);
        return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
    }, [isCityModalOpen, setIsCityModalOpen]);
    const isToday = selectedDay === 0;                                                                       
    const selectedDate = daily?.time[selectedDay];

    const weatherCode = isToday ? weather?.weather_code : daily?.weather_code[selectedDay];
    const condition = typeof weatherCode === "number"
        ? getWeatherDescription(weatherCode, text)
        : text("Weather conditions unavailable", "وضعیت آب‌وهوا در دسترس نیست");

    // 1. ساختن تاریخ و زمان فعلی
    const now = new Date();
    // 2. تنظیم فرمت نمایش ساعت
    const formatter = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        hourCycle: "h23",
        timeZone: timezone ?? undefined,
    });

    // 3. گرفتن ساعت شهر انتخاب‌شده
    // خروجی به صورت استرینگ هست اگر عملکرد ریاضی داشته باشی باید نامبرش کنی
    // پایین نوشتمش :
    const hourString = formatter.format(now);
    // 4. تبدیل ساعت متنی به عدد
    // const selectedHour = Number(hourString);

    const selectedTime = selectedDate + "T" + hourString + ":00";
    const selectedIndex = hourly?.time.indexOf(selectedTime) ?? -1;
    
    const feelsLike = isToday
        ? weather?.apparent_temperature ?? "--"
        : selectedIndex !== -1
            ? hourly?.apparent_temperature[selectedIndex] ?? "--"
            : "--";

    const windSpeed = isToday
        ? weather?.wind_speed_10m ?? "--"
        : selectedIndex >= 0
            ? hourly?.wind_speed_10m[selectedIndex] ?? "--"
            : "--";

    const windDirection = isToday
        ? weather?.wind_direction_10m ?? "--"
        : selectedIndex >= 0
            ? hourly?.wind_direction_10m[selectedIndex] ?? "--"
            : "--";

    const humidity = isToday
        ? weather?.relative_humidity_2m ?? "--"
        : selectedIndex >= 0
            ? hourly?.relative_humidity_2m[selectedIndex] ?? "--"
            : "--";

    const temperature = isToday
        ? weather?.temperature_2m ?? "--"
        : selectedIndex >= 0
            ? hourly?.temperature_2m[selectedIndex] ?? "--"
            : "--";



    const MyData = [
        { id: 1, name: t("wind"), title: `${typeof windSpeed === "number" ? fmt.wind(windSpeed) : "--"}`, des: `${typeof windDirection === "number" ? fmt.number(windDirection, 0) : windDirection}°`, icon: Wind },
        { id: 2, name: t("humidity"), title: `${typeof humidity === "number" ? fmt.number(humidity, 0) : humidity} %`, icon: Droplets },
        { id: 3, name: t("sunrise"), title: `${fmt.time(daily?.sunrise[selectedDay])}`, icon: Sunrise },
        { id: 4, name: t("sunset"), title: `${fmt.time(daily?.sunset[selectedDay])}`, icon: Sunset },
    ];

    const time = daily?.time[selectedDay] ?
        new Date(daily.time[selectedDay] + "T12:00").toLocaleDateString(fmt.locale, {
            weekday: "short",
            day: "numeric",
            month: "short",
        })
        : null;



    // Loading
    if (!weather || !daily) {
        return (
            <div className="relative flex h-[340px] w-full items-center justify-center overflow-hidden rounded-[20px] border border-blue-100/70 bg-gradient-to-br from-slate-50 via-white to-blue-50 p-5 lg:h-full">
                <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-sky-300/20 blur-3xl animate-pulse" />
                <div className="pointer-events-none absolute -bottom-20 -right-16 h-56 w-56 rounded-full bg-indigo-300/20 blur-3xl animate-pulse" />

                <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="relative mb-7 flex h-32 w-32 items-center justify-center">
                        <div className="absolute inset-1 rounded-full border border-blue-200/70 animate-[spin_18s_linear_infinite]" />
                        <div className="absolute inset-4 rounded-full border border-dashed border-sky-300/70 animate-[spin_12s_linear_infinite_reverse]" />

                        <span className="absolute right-3 top-5 h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_14px_rgba(56,189,248,0.8)] animate-pulse" />
                        <span className="absolute bottom-5 left-3 h-2 w-2 rounded-full bg-indigo-400 animate-bounce" />
                        <span className="absolute right-5 bottom-7 h-1.5 w-1.5 rounded-full bg-blue-300 animate-ping" />

                        <div className="absolute inset-7 rounded-full bg-blue-300/20 blur-xl animate-pulse" />
                        <CloudSun className="relative z-10 h-[58px] w-[58px] text-blue-500 drop-shadow-[0_8px_12px_rgba(59,130,246,0.2)] animate-bounce" strokeWidth={1.5} />
                    </div>

                    <h3 className="text-base font-semibold tracking-wide text-slate-800">
                        {t("preparingForecast")}
                    </h3>
                    <p className="mt-2 text-xs text-slate-500">
                        {t("fetchingWeather")}
                    </p>

                    <div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-blue-100">
                        <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 animate-[pulse_1.5s_ease-in-out_infinite]" />
                    </div>

                    <p className="mt-3 text-[10px] font-medium tracking-[0.2em] text-blue-400">
                        SKYCAST
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-slate-800 shadow-[0_8px_30px_rgba(30,64,175,0.06)]">

            {/* Header */}
            <div className="relative z-30 flex flex-wrap items-center justify-between gap-3 px-4 pt-5 sm:px-6">

                <div className="flex min-w-0 items-center gap-3">
                    <MapPin size={21} strokeWidth={2} className="shrink-0 text-blue-600" />

                    <div className="min-w-0">
                        <h2 className="truncate text-lg text-slate-800 sm:text-xl">
                            {cityName}
                        </h2>

                        <p className="mt-1 text-xs text-slate-400">
                            {time}{!isToday && " · " + fmt.time(selectedTime) + " " + t("localTime")}
                        </p>
                    </div>
                </div>

                <div ref={citySearchRef} className="relative shrink-0">
                    <button
                        type="button"
                        aria-expanded={Boolean(isCityModalOpen)}
                        onClick={() => setIsCityModalOpen?.(!isCityModalOpen)}
                        className="flex shrink-0 items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-[11px] text-blue-600 transition hover:bg-blue-100 sm:px-4 sm:text-xs"
                    >
                        <MapPin size={15} />
                        {t("changeCity")}
                    </button>

                    {isCityModalOpen && (
                    <div className="absolute end-0 top-full z-40 mt-2 flex w-[min( min( calc(100vw - 2.5rem), 320px), 320px)] items-center gap-2 rounded-xl border border-slate-100 bg-white p-2 text-[12px] shadow-xl sm:w-80">
                        <input
                            className="min-w-0 flex-1 outline-none"
                            value={searchQuery}
                            type="text"
                            aria-label={t("changeCity")}
                            onKeyDown={event => {
                                if (event.key === "Enter") handleSearch?.();
                                if (event.key === "Escape") setIsCityModalOpen?.(false);
                            }}
                            onChange={(e) => setSearchQuery?.(e.target.value)}
                            placeholder={t("searchCity")}
                        />

                        <button
                            onClick={handleSearch}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-90"
                            aria-label={t("search")}
                        >
                            <Search size={16} strokeWidth={2.2} />
                        </button>
                    </div>
                    )}
                </div>

            </div>

            {/* Temperature */}
            <div className="relative z-10 flex flex-1 flex-col items-start gap-2.5 px-4 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-6 sm:py-3">

                {WeatherIcon && (
                    <WeatherIcon
                        size={82}
                        className="h-12 w-12 shrink-0 text-blue-500 sm:h-[70px] sm:w-[70px]"
                    />
                )}

                <div className="flex min-w-0 flex-col">
                    <h1 className="text-4xl leading-none tracking-tight text-slate-800 sm:text-5xl">
                        {typeof temperature === "number" ? fmt.number(fmt.temp(temperature)) : "--"}{fmt.degree}
                    </h1>

                    <p className="mt-2 text-sm font-semibold text-slate-600 sm:text-base">
                        {condition}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:gap-3 sm:text-sm">
                        <span>
                            {t("feelsLike")} {typeof feelsLike === "number" ? fmt.number(fmt.temp(feelsLike)) : "--"}°
                        </span>

                        <span className="text-slate-300">·</span>

                        <span>
                            {t("high")}: {fmt.number(fmt.temp(daily.temperature_2m_max[selectedDay]))}°
                        </span>

                        <span>
                            {t("low")}: {fmt.number(fmt.temp(daily.temperature_2m_min[selectedDay]))}°
                        </span>
                    </div>
                </div>
            </div>

            {city && (
                <div className="relative z-10 px-5 pb-4 sm:px-8">
                    <Link href={`/${locale}/cities/${city.id}?name=${encodeURIComponent(city.name)}&country=${encodeURIComponent(city.country ?? "")}&lat=${city.latitude}&lon=${city.longitude}`} className="inline-flex items-center justify-center rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-100">
                        {t("seeMore")}
                    </Link>
                </div>
            )}

            {/* Weather Details */}
            <div className="relative z-10 mt-auto grid grid-cols-2 gap-y-4 border-t border-slate-200/80 bg-slate-50/70 px-2 py-4 sm:grid-cols-4 sm:gap-y-0 sm:px-3 sm:py-3">

                {MyData.map((val) => {
                    const Icon = val.icon;

                    return (
                        <div
                            key={val.id}
                            className="flex min-w-0 items-center justify-center gap-2 px-1"
                        >

                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 sm:h-9 sm:w-9">
                                <Icon size={18} strokeWidth={1.7} />
                            </span>

                            <div className="min-w-0">
                                <p className="text-[10px] text-slate-400">
                                    {val.name}
                                </p>

                                <p className="whitespace-nowrap text-[11px] text-slate-800 sm:text-xs">
                                    {val.title}
                                </p>

                                {val.des && (
                                    <p className="text-[10px] text-slate-400">
                                        {val.des}
                                    </p>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
