
"use client";

import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import type { TempertureTrendsProps } from "@/types/types";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";

import { Thermometer } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { useState } from "react";

export default function TempertureTrends({ hourly, daily }: TempertureTrendsProps) {
    const { text } = useLocale();

    const fmt = useWeatherFormat();
    const chartData = hourly?.time.slice(0, 24).map((val, index) => ({
        time: fmt.time(val),
        temperature: fmt.temp(hourly.temperature_2m[index]),
    })) ?? [];

    const weekday = daily?.time.map((val, index) => {
        return {
            time: new Date(val + "T12:00").toLocaleDateString(fmt.locale, {
                weekday: "short",
            }),
            temperature: fmt.temp(daily.temperature_2m_max[index]),
        };
    }) ?? [];

    const [selectedPeriod, setSelectedPeriod] = useState("today");

    const activeData = selectedPeriod === "today" ? chartData : weekday;

    return (
        <div className="h-full w-full min-w-0 overflow-hidden rounded-2xl border border-blue-100 bg-white p-4 shadow-sm dark:border-[#2a405a] dark:bg-[#101e31] dark:shadow-black/20 sm:p-5">

            {/* Header */}
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex min-w-0 items-center gap-3">
                    <Thermometer size={23} className="shrink-0 text-blue-800 sm:h-[25px] sm:w-[25px]" />

                    <h2 className="text-base font-semibold text-blue-950 sm:text-lg">
                        {text("Temperature Trend", "روند دما")}
                    </h2>
                </div>

                {/* Period Selector */}
                <div className="flex w-fit items-center rounded-full bg-blue-50 p-1 dark:bg-[#17283f]">

                    <button
                        type="button"
                        className={`rounded-full px-3 py-2 text-xs transition sm:px-5 sm:text-sm
                        ${selectedPeriod === "today"
                            ? "bg-blue-600 text-white shadow-sm"
                            : "text-blue-700"
                        }`}
                        onClick={() => setSelectedPeriod("today")}
                    >
                        {text("Today", "امروز")}
                    </button>

                    <button
                        type="button"
                        className={`rounded-full px-3 py-2 text-xs transition sm:px-5 sm:text-sm
                        ${selectedPeriod === "7days"
                            ? "bg-blue-600 text-white shadow-sm"
                            : "text-blue-700"
                        }`}
                        onClick={() => setSelectedPeriod("7days")}
                    >
                        {text("7 Days", "۷ روز")}
                    </button>

                </div>
            </div>

            {/* Chart */}
            <div className="h-[220px] w-full min-w-0 sm:h-[250px]">

                <ResponsiveContainer width="100%" height="100%">

                    <AreaChart
                        data={activeData}
                        margin={{ top: 10, right: 5, left: 0, bottom: 0 }}
                    >

                        <defs>
                            <linearGradient
                                id="temperatureGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#2878FF"
                                    stopOpacity={0.25}
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#2878FF"
                                    stopOpacity={0.02}
                                />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            stroke="var(--plot-line)"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="time"
                            minTickGap={8}
                            tick={{ fontSize: 10, fill: "var(--plot-label)" }}
                            axisLine={false}
                            tickLine={false}
                            tickMargin={11}
                        />

                        <YAxis
                            domain={["auto", "auto"]}
                            tick={{ fontSize: 10, fill: "var(--plot-label)" }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(value) => `${fmt.number(Number(value), 0)}°`}
                            width={35}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#245A9D",
                                border: "none",
                                borderRadius: "10px",
                                fontSize: "12px",
                            }}
                            labelStyle={{ color: "#fff" }}
                            itemStyle={{ color: "#fff" }}
                            formatter={(value) => [`${typeof value === "number" ? fmt.number(value) : value}${fmt.degree}`, text("Temperature", "دما")]}
                        />

                        <Area
                            type="monotone"
                            dataKey="temperature"
                            stroke="#2878FF"
                            strokeWidth={2}
                            fill="url(#temperatureGradient)"
                            dot={{
                                r: 2.5,
                                fill: "#2878FF",
                                stroke: "#fff",
                                strokeWidth: 1,
                            }}
                            activeDot={{
                                r: 5,
                                fill: "#2878FF",
                                stroke: "#fff",
                                strokeWidth: 2,
                            }}
                        />

                    </AreaChart>

                </ResponsiveContainer>
            </div>
        </div>
    );
}
