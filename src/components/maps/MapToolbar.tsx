"use client";

import { Droplets, Thermometer, Wind } from "lucide-react";
import { metrics, type Metric } from "@/hooks/usePreferences";
import { useLocale } from "@/i18n/LocaleProvider";

const icons = { temperature_2m: Thermometer, relative_humidity_2m: Droplets, wind_speed_10m: Wind };

export default function MapToolbar({ metric, onChange }: { metric: Metric; onChange: (metric: Metric) => void }) {
    const { text } = useLocale();
    const labels: Record<Metric, string> = {
        temperature_2m: text("Temperature", "دما"),
        relative_humidity_2m: text("Humidity", "رطوبت"),
        wind_speed_10m: text("Wind", "باد"),
    };
    return (
        <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1">
            {(Object.keys(metrics) as Metric[]).map(key => {
                const Icon = icons[key];
                return (
                    <button key={key} aria-pressed={metric === key} onClick={() => onChange(key)}
                        className="flex flex-auto items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-medium text-slate-600 aria-pressed:bg-white aria-pressed:text-blue-700 aria-pressed:shadow-sm sm:px-3 sm:text-sm">
                        <Icon size={16} /> {labels[key]}
                    </button>
                );
            })}
        </div>
    );
}
