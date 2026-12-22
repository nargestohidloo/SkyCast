"use client";

import { CloudRain, MapPin, Sun, ThermometerSnowflake, ThermometerSun } from "lucide-react";
import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import MainLayout from "@/components/layout/MainLayout";
import { useWeather } from "@/hooks/useWeather";
import ReportChart, { dayLabel } from "./ReportChart";
import StatCard from "./StatCard";
import ReportsSkeleton from "./ReportsSkeleton";
import { useLocale } from "@/i18n/LocaleProvider";

export default function ReportsPage() {
    const fmt = useWeatherFormat();
    const { t, text } = useLocale();
    const { daily, city, cityName, loading, error, retry } = useWeather(false);

    const highs = daily?.temperature_2m_max.map(fmt.temp) ?? [];
    const lows = daily?.temperature_2m_min.map(fmt.temp) ?? [];
    const rain = daily?.precipitation_sum?.map(fmt.rain) ?? [];
    const uv = daily?.uv_index_max ?? [];
    const high = Math.max(...highs);
    const low = Math.min(...lows);
    const peak = Math.max(...uv);

    return (
        <MainLayout>
            <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-slate-800 shadow-sm sm:p-6">
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
                            <MapPin size={20} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">{text("Weather analytics", "تحلیل آب‌وهوا")}</p>
                            <h1 className="mt-1 truncate text-xl font-semibold sm:text-2xl">{city?.name || cityName || t("reportsForecast")}</h1>
                            {city?.country && <p className="mt-0.5 text-sm text-slate-500">{city.country}</p>}
                        </div>
                    </div>
                    {daily && <p className="text-sm text-slate-500">{dayLabel(daily.time[0], fmt.locale)} – {dayLabel(daily.time[6], fmt.locale)} · {t("localDates")}</p>}
                </div>
                {loading && !daily && <ReportsSkeleton />}
                {error && <p role="alert">{error} <button className="underline" onClick={retry}>{t("reloadForecast")}</button></p>}
                {daily && (
                    <>
                        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                            <StatCard title={t("warmest")} icon={ThermometerSun} value={fmt.number(high, 0) + fmt.degree} detail={dayLabel(daily.time[highs.indexOf(high)], fmt.locale)} />
                            <StatCard title={t("coldest")} icon={ThermometerSnowflake} value={fmt.number(low, 0) + fmt.degree} detail={dayLabel(daily.time[lows.indexOf(low)], fmt.locale)} />
                            <StatCard title={t("precipitation")} icon={CloudRain} value={fmt.number(rain.reduce((sum, n) => sum + n, 0), 2) + " " + fmt.depth} detail={t("sevenDayTotal")} />
                            <StatCard title={t("peakUv")} icon={Sun} value={fmt.number(peak, 0)} detail={dayLabel(daily.time[uv.indexOf(peak)], fmt.locale)} />
                        </div>
                        <ReportChart daily={daily} />
                        <div className="overflow-x-auto rounded-2xl bg-white p-4 shadow-sm">
                            <table className="w-full whitespace-nowrap text-end text-sm tabular-nums [&_th]:p-3 [&_td]:p-3">
                                <caption className="p-3 text-start text-lg font-semibold">{t("dailyBreakdown")}</caption>
                                <thead className="bg-slate-50 text-slate-600">
                                    <tr><th className="text-start">{t("date")}</th><th>{t("high")}</th><th>{t("low")}</th><th>{t("precipitation")}</th><th>{t("uvMax")}</th><th>{t("sunrise")}</th><th>{t("sunset")}</th></tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {daily.time.map((day, i) => (
                                        <tr key={day}>
                                            <th scope="row" className="text-start font-medium">{dayLabel(day, fmt.locale)}</th>
                                            <td>{fmt.number(highs[i], 1)}{fmt.degree}</td><td>{fmt.number(lows[i], 1)}{fmt.degree}</td><td>{fmt.number(rain[i], 2)} {fmt.depth}</td><td>{fmt.number(uv[i], 0)}</td>
                                            <td>{fmt.time(daily.sunrise[i])}</td><td>{fmt.time(daily.sunset[i])}</td>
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
