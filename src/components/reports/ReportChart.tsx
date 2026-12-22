import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import { useState } from "react";
import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { DailyWeather } from "@/types/types";
import { useLocale } from "@/i18n/LocaleProvider";

export function dayLabel(date: string, locale = "en-US") {
    return new Date(date + "T12:00").toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short" });
}

export default function ReportChart({ daily }: { daily: DailyWeather }) {
    const fmt = useWeatherFormat();
    const { t } = useLocale();
    const [rain, setRain] = useState(false);
    const rows = daily.time.map((date, index) => ({
        date: dayLabel(date, fmt.locale),
        high: fmt.temp(daily.temperature_2m_max[index]),
        low: fmt.temp(daily.temperature_2m_min[index]),
        rain: fmt.rain(daily.precipitation_sum?.[index] ?? 0),
    }));

    return (
        <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-[#2a405a] dark:bg-[#101e31] dark:shadow-black/20 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">{t("sevenDayOutlook")}</h2>
                <div className="flex rounded-xl bg-slate-100 p-1 text-xs dark:bg-[#17283f] sm:text-sm">
                    {[t("temperature"), t("precipitation")].map((name, index) => (
                        <button key={name} aria-pressed={rain === Boolean(index)} onClick={() => setRain(Boolean(index))}
                            className="rounded-lg px-3 py-2 aria-pressed:bg-white aria-pressed:text-blue-700 aria-pressed:shadow-sm dark:aria-pressed:bg-[#294b70] dark:aria-pressed:text-[#e8f1ff]">{name}</button>
                    ))}
                </div>
            </div>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={rows} margin={{ left: 0, right: 12, top: 10 }}>
                        <CartesianGrid vertical={false} stroke="var(--plot-line)" />
                        <XAxis dataKey="date" tickFormatter={date => date.slice(0, 3)} axisLine={false} tickLine={false}
                            tick={{ fill: "var(--plot-label)", fontSize: 11 }} />
                        <YAxis width={48} unit={rain ? fmt.depth : "°"} domain={[rain ? 0 : "auto", "auto"]}
                            tickFormatter={value => fmt.number(Number(value), 1)}
                            tick={{ fill: "var(--plot-label)", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ background: "var(--canvas)", border: "none", borderRadius: 12 }} formatter={(value, name) => [typeof value === "number" ? fmt.number(value, 2) : value, name]} />
                        <Legend />
                        {rain ? <Bar dataKey="rain" name={t("precipitation")} unit={" " + fmt.depth} fill="#4297ef" radius={[8, 8, 0, 0]} maxBarSize={44} /> : (
                            <>
                                <Line dataKey="high" name={t("high")} unit={fmt.degree} stroke="#f08a40" strokeWidth={3} type="monotone" />
                                <Line dataKey="low" name={t("low")} unit={fmt.degree} stroke="#3888fc" strokeWidth={3} type="monotone" />
                            </>
                        )}
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}
