"use client";

import { CloudRain, Download, Sun, ThermometerSnowflake, ThermometerSun } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { useWeather } from "@/hooks/useWeather";
import ReportChart, { dayLabel } from "./ReportChart";
import StatCard from "./StatCard";

export default function ReportsPage() {
    const { daily, cityName, searchQuery, setSearchQuery, handleSearch, loading, error, retry } = useWeather(false);

    function download() {
        if (!daily) return;
        const rows = daily.time.map((date, i) => [
            date, daily.temperature_2m_max[i], daily.temperature_2m_min[i],
            daily.precipitation_sum?.[i], daily.uv_index_max[i], daily.sunrise[i], daily.sunset[i],
        ].join(","));
        const csv = ["Date,High (C),Low (C),Precipitation (mm),Max UV,Sunrise,Sunset", ...rows].join("\r\n");
        const link = document.createElement("a");
        link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
        link.download = `SkyCast-${cityName}-${daily.time[0]}.csv`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }

    const highs = daily?.temperature_2m_max ?? [];
    const lows = daily?.temperature_2m_min ?? [];
    const rain = daily?.precipitation_sum ?? [];
    const uv = daily?.uv_index_max ?? [];
    const high = Math.max(...highs);
    const low = Math.min(...lows);
    const peak = Math.max(...uv);

    return (
        <MainLayout searchQuery={searchQuery} setSearchQuery={setSearchQuery} handleSearch={handleSearch}>
            <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-linear-to-r from-blue-950 to-blue-700 p-6 text-white">
                    <div>
                        <h1 className="text-2xl font-semibold">{cityName || "Weather"} forecast</h1>
                        {daily && <p className="mt-1 text-sm text-blue-100">{dayLabel(daily.time[0])} – {dayLabel(daily.time[6])} · Local dates</p>}
                    </div>
                    <button disabled={!daily || loading} onClick={download} className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-blue-900 disabled:opacity-50">
                        <Download size={17} /> Download CSV
                    </button>
                </div>
                {loading && <p role="status">Loading forecast…</p>}
                {error && <p role="alert">{error} <button className="underline" onClick={retry}>Reload forecast</button></p>}
                {daily && (
                    <>
                        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                            <StatCard title="Warmest" icon={ThermometerSun} value={high + "°C"} detail={dayLabel(daily.time[highs.indexOf(high)])} />
                            <StatCard title="Coldest" icon={ThermometerSnowflake} value={low + "°C"} detail={dayLabel(daily.time[lows.indexOf(low)])} />
                            <StatCard title="Precipitation" icon={CloudRain} value={rain.reduce((sum, n) => sum + n, 0).toFixed(1) + " mm"} detail="Seven-day total" />
                            <StatCard title="Peak UV" icon={Sun} value={String(peak)} detail={dayLabel(daily.time[uv.indexOf(peak)])} />
                        </div>
                        <ReportChart daily={daily} />
                        <div className="overflow-x-auto rounded-2xl bg-white p-4 shadow-sm">
                            <table className="w-full whitespace-nowrap text-right text-sm tabular-nums [&_th]:p-3 [&_td]:p-3">
                                <caption className="p-3 text-left text-lg font-semibold">Daily breakdown</caption>
                                <thead className="bg-slate-50 text-slate-600">
                                    <tr><th className="text-left">Date</th><th>High</th><th>Low</th><th>Precipitation</th><th>UV max</th><th>Sunrise</th><th>Sunset</th></tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {daily.time.map((day, i) => (
                                        <tr key={day}>
                                            <th scope="row" className="text-left font-medium">{dayLabel(day)}</th>
                                            <td>{highs[i]}°C</td><td>{lows[i]}°C</td><td>{rain[i]} mm</td><td>{uv[i]}</td>
                                            <td>{daily.sunrise[i]?.split("T")[1] ?? "—"}</td><td>{daily.sunset[i]?.split("T")[1] ?? "—"}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </div>
        </MainLayout>
    );
}
