"use client";

import { CloudRain, Sun, ThermometerSnowflake, ThermometerSun } from "lucide-react";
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

    const selectedCityLabel = city?.country
        ? `${city.name} · ${city.country}`
        : city?.name || cityName || text("Selected city", "شهر انتخاب‌شده");
    const dateRange = daily
        ? `${dayLabel(daily.time[0], fmt.locale)} – ${dayLabel(daily.time[6], fmt.locale)}`
        : undefined;

    return (
        <MainLayout
            headerTitle={text("Weather reports", "گزارش‌های آب‌وهوا")}
            headerSubtitle={selectedCityLabel}
            headerMeta={dateRange}
        >
            <div className="space-y-4">
                {loading && !daily && <ReportsSkeleton />}
                {error && <p role="alert">{error} <button className="underline" onClick={retry}>{t("reloadForecast")}</button></p>}
                {daily && (
                    <>
                        <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
                            <StatCard title={t("warmest")} icon={ThermometerSun} value={fmt.number(high, 0) + fmt.degree} detail={dayLabel(daily.time[highs.indexOf(high)], fmt.locale)} />
                            <StatCard title={t("coldest")} icon={ThermometerSnowflake} value={fmt.number(low, 0) + fmt.degree} detail={dayLabel(daily.time[lows.indexOf(low)], fmt.locale)} />
                            <StatCard title={t("precipitation")} icon={CloudRain} value={fmt.number(rain.reduce((sum, n) => sum + n, 0), 2) + " " + fmt.depth} detail={t("sevenDayTotal")} />
                            <StatCard title={t("peakUv")} icon={Sun} value={fmt.number(peak, 0)} detail={dayLabel(daily.time[uv.indexOf(peak)], fmt.locale)} />
                        </div>
                        <ReportChart daily={daily} />
                        <div className="overflow-x-auto rounded-2xl bg-white p-3.5 shadow-sm">
                            <table className="w-full whitespace-nowrap text-end text-sm tabular-nums [&_th]:p-2.5 [&_td]:p-2.5">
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
