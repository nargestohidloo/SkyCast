"use client";

import { Bell } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePreferences } from "@/hooks/usePreferences";
import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import { getWeather } from "@/services/weather";
import type { WeatherApiData } from "@/types/types";
import { useLocale } from "@/i18n/LocaleProvider";

export default function WeatherNotifications() {
    const { home, updates, alerts } = usePreferences();
    const { locale, t } = useLocale();
    const format = useWeatherFormat();
    const fa = locale === "fa";
    const [data, setData] = useState<WeatherApiData | null>();
    const menu = useRef<HTMLDetailsElement>(null);

    useEffect(() => {
        let active = true;
        async function refresh() {
            if (document.hidden || (!updates && !alerts)) return;
            try {
                const weather = await getWeather(home.latitude, home.longitude);
                if (active) setData(weather);
            } catch { if (active) setData(null); }
        }
        refresh();
        const timer = setInterval(refresh, 30 * 60 * 1000);
        const close = (e: PointerEvent) => {
            if (menu.current && !menu.current.contains(e.target as Node)) menu.current.open = false;
        };
        document.addEventListener("pointerdown", close);
        document.addEventListener("visibilitychange", refresh);
        return () => {
            active = false;
            clearInterval(timer);
            document.removeEventListener("pointerdown", close);
            document.removeEventListener("visibilitychange", refresh);
        };
    }, [home.latitude, home.longitude, updates, alerts]);

    if (!updates && !alerts) return null;
    const code = data?.daily.weather_code[0] ?? 0;
    const alert = code >= 95 ? t("thunderstorms") :
        [65, 67, 82].includes(code) ? t("heavyRain") :
        [71, 73, 75, 77, 85, 86].includes(code) ? t("snow") : "";
    return (
        <details ref={menu} className="relative z-[60]" onKeyDown={e => { if (e.key === "Escape") e.currentTarget.open = false; }}>
            <summary aria-label={t("weatherNotifications")} className="relative grid size-8 cursor-pointer list-none place-items-center rounded-full bg-blue-50 text-blue-700">
                <Bell size={17} />
                {alerts && alert && <span className="absolute right-0 top-0 size-2 rounded-full bg-amber-500" />}
            </summary>
            <div dir={fa ? "rtl" : "ltr"} className="absolute -right-10 top-12 w-64 space-y-3 rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-lg">
                <strong>{home.name}</strong>
                {data ? <>
                    {updates && <p>{format.number(format.temp(data.current.temperature_2m))}{format.degree} · {format.time(data.current.time)}<br />
                        {t("today")} · {format.number(format.temp(data.daily.temperature_2m_min[0]))}° – {format.number(format.temp(data.daily.temperature_2m_max[0]))}°</p>}
                    {alerts && <p>{t("today")} · {alert || t("noMatchingAlerts")}</p>}
                </> : <p>{data === null ? t("weatherUnavailable") : "…"}</p>}
            </div>
        </details>
    );
}
