
"use client";

import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import { ForecastProps } from "@/types/types";
import { CalendarDays } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";

export default function Forecast({
    daily,
    DailyIcon,
    selectedDay,
    setSelectedDay
}: ForecastProps) {

    const fmt = useWeatherFormat();
    const { t } = useLocale();
    const MyData = daily?.time.map((day, index) => {
        const date = new Date(day + "T12:00");
        return {
            id: index + 1,
            name: date.toLocaleDateString(fmt.locale, { weekday: "short" }),
            date: date.toLocaleDateString(fmt.locale, { day: "numeric", month: "short" }),
            icon: DailyIcon?.[index],
            temperture: daily.temperature_2m_max[index],
            temp: daily.temperature_2m_min[index],
        };
    }) ?? [];

    const [tempUnit, setTempUnit] = useState<"C" | "F">(fmt.degree === "°F" ? "F" : "C");

    function convertTemp(val: number | undefined) {
        if (val === undefined) return "--";

        if (tempUnit === "C") {
            return fmt.number(Math.round(val), 0);
        }

        return fmt.number(Math.round(val * 1.8 + 32), 0);
    }

    return (
        <div className="h-full w-full min-w-0 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_30px_rgba(30,64,175,0.05)] dark:border-[#2a405a] dark:bg-[#101e31] dark:shadow-black/20 sm:p-6">

            {/* Header */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 sm:h-11 sm:w-11">
                        <CalendarDays size={22} />
                    </div>

                    <div className="min-w-0">
                        <h2 className="text-base font-bold text-slate-800">
                            {t("sevenDayForecast")}
                        </h2>
                        <p className="mt-1 text-xs text-slate-400">
                            {t("dailyWeatherOverview")}
                        </p>
                    </div>
                </div>

                {/* Temperature Unit */}
                <div className="flex shrink-0 items-center gap-1 rounded-full bg-slate-100 p-1">
                    <button
                        type="button"
                        onClick={() => setTempUnit("C")}
                        className={`rounded-full px-3 py-2 text-xs font-semibold transition sm:px-4
                            ${tempUnit === "C"
                                ? "bg-blue-600 text-white shadow-sm"
                                : "text-slate-500 hover:bg-white hover:text-blue-600"
                            }`}
                    >
                        °C
                    </button>

                    <button
                        type="button"
                        onClick={() => setTempUnit("F")}
                        className={`rounded-full px-3 py-2 text-xs font-semibold transition sm:px-4
                            ${tempUnit === "F"
                                ? "bg-blue-600 text-white shadow-sm"
                                : "text-slate-500 hover:bg-white hover:text-blue-600"
                            }`}
                    >
                        °F
                    </button>
                </div>
            </div>

            {/* Forecast Cards */}
            <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 lg:grid lg:grid-cols-7 lg:overflow-visible lg:pb-0">

                {MyData.map((val) => {
                    const Icon = val.icon;

                    return (
                        <button
                            type="button"
                            key={val.id}
                            onClick={() => setSelectedDay(val.id - 1)}
                            className={`  group flex min-h-[180px] w-[115px] shrink-0 snap-start flex-col items-center justify-between rounded-2xl border p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[125px] lg:min-h-[190px] lg:w-auto lg:min-w-0
                            ${selectedDay === val.id - 1
                                    ? "border-blue-500 bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-200 dark:border-[#6aaaf1] dark:from-[#286bb8] dark:to-[#1b4e89] dark:shadow-black/30"
                                    : "border-slate-100 bg-slate-50/70 text-slate-800 hover:border-blue-200 hover:bg-blue-50/50 dark:border-[#263b53] dark:bg-[#17283f] dark:text-[#e2ecf9] dark:hover:border-[#456b91] dark:hover:bg-[#1b3552]"
                                }`}
                        >

                            {/* Day */}
                            <div className="flex flex-col items-center gap-1">
                                <span className="text-sm font-bold">
                                    {val.name}
                                </span>

                                <span className={`text-xs 
                                ${selectedDay === val.id - 1
                                        ? "text-blue-100"
                                        : "text-slate-400"
                                    }`}>
                                    {val.date}
                                </span>
                            </div>

                            {/* Weather Icon */}
                            <div className={`mt-1.5 flex h-12 w-12 items-center justify-center rounded-2xl transition sm:h-14 sm:w-14
                            ${selectedDay === val.id - 1
                                    ? "bg-white/15 text-white"
                                    : "bg-white text-blue-500 shadow-sm"
                                }`}>
                                {Icon && <Icon size={30} strokeWidth={1.7} />}
                            </div>

                            {/* Temperature */}
                            <div className="flex flex-col items-center gap-1">
                                <span className="text-xl font-bold tracking-tight sm:text-2xl">
                                    {convertTemp(val.temperture)}°
                                </span>

                                <span className={`text-[11px] font-medium 
                                ${selectedDay === val.id - 1
                                        ? "text-blue-100"
                                        : "text-slate-400"
                                    }`}>
                                    {convertTemp(val.temp)}°
                                </span>
                            </div>

                        </button>
                    );
                })}
            </div>
        </div>
    );
}
