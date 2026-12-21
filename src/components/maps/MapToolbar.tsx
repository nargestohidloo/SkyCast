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
        <div className="maps-toolbar flex flex-wrap gap-1.5 rounded-2xl border border-[#dce6f1] bg-[#eaf0f7] p-1.5 dark:border-[#30445e] dark:bg-[#1a2b41]">
            {(Object.keys(metrics) as Metric[]).map(key => {
                const Icon = icons[key];
                return (
                    <button key={key} aria-pressed={metric === key} onClick={() => onChange(key)}
                        className="flex flex-auto items-center justify-center gap-2 rounded-xl border border-transparent px-3 py-2.5 text-xs font-semibold text-[#60748e] transition-all duration-200 hover:bg-white/70 hover:text-[#294f7d] aria-pressed:border-[#d5e2f1] aria-pressed:bg-white aria-pressed:text-[#245b9b] aria-pressed:shadow-[0_2px_8px_rgba(30,65,108,0.09)] dark:text-[#a9bad0] dark:hover:bg-[#263b55] dark:hover:text-[#e5efff] dark:aria-pressed:border-[#456080] dark:aria-pressed:bg-[#2b4563] dark:aria-pressed:text-[#d9eaff] dark:aria-pressed:shadow-black/20 sm:px-4 sm:text-sm">
                        <Icon size={16} strokeWidth={1.9} /> {labels[key]}
                    </button>
                );
            })}
        </div>
    );
}
