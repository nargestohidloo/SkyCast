import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import { useState } from "react";
import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { DailyWeather } from "@/types/types";

export function dayLabel(date: string) {
    return new Date(date + "T12:00").toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" });
}

export default function ReportChart({ daily }: { daily: DailyWeather }) {
    const fmt = useWeatherFormat();
    const [rain, setRain] = useState(false);
    const rows = daily.time.map((date, index) => ({
        date: dayLabel(date),
        high: fmt.temp(daily.temperature_2m_max[index]),
        low: fmt.temp(daily.temperature_2m_min[index]),
        rain: fmt.rain(daily.precipitation_sum?.[index] ?? 0),
    }));

    return (
        <section className="min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">Seven-day outlook</h2>
                <div className="flex rounded-xl bg-slate-100 p-1 text-xs sm:text-sm">
                    {["Temperature", "Precipitation"].map((name, index) => (
                        <button key={name} aria-pressed={rain === Boolean(index)} onClick={() => setRain(Boolean(index))}
                            className="rounded-lg px-3 py-2 aria-pressed:bg-white aria-pressed:text-blue-700 aria-pressed:shadow-sm">{name}</button>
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
                            tick={{ fill: "var(--plot-label)", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ background: "var(--canvas)", border: "none", borderRadius: 12 }} />
                        <Legend />
                        {rain ? <Bar dataKey="rain" name="Precipitation" unit={" " + fmt.depth} fill="#4297ef" radius={[8, 8, 0, 0]} maxBarSize={44} /> : (
                            <>
                                <Line dataKey="high" name="High" unit={fmt.degree} stroke="#f08a40" strokeWidth={3} type="monotone" />
                                <Line dataKey="low" name="Low" unit={fmt.degree} stroke="#3888fc" strokeWidth={3} type="monotone" />
                            </>
                        )}
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}
