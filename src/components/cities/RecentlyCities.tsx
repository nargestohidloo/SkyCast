"use client";

import { Clock } from "lucide-react";
import type { City } from "@/types/types";
import { useLocale } from "@/i18n/LocaleProvider";

interface RecentlyCitiesProps {
    cities: City[];
    onSelectCity: (city: City) => void;
}

export default function RecentlyCities({ cities, onSelectCity }: RecentlyCitiesProps) {
    const { text, locale } = useLocale();

    return (
        <section aria-label={text("Recently visited cities", "شهرهای بازدیدشده")} className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <Clock size={16} className="text-blue-500" />
                <h2>{text("Recently visited", "شهرهای بازدیدشده")}</h2>
                <span className="text-xs font-normal text-slate-400">({cities.length}/5)</span>
            </div>

            {cities.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-4 py-5 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                    {text("Cities you open will appear here.", "شهرهایی که صفحه آب‌وهوایشون رو باز کنی، اینجا نمایش داده می‌شن.")}
                </p>
            ) : (
                <div className="flex flex-wrap gap-2">
                    {cities.map(city => (
                        <button
                            type="button"
                            key={`${city.id}-${city.latitude}-${city.longitude}`}
                            onClick={() => onSelectCity(city)}
                            className="inline-flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-start transition hover:border-blue-300 hover:bg-blue-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600 dark:hover:bg-slate-800"
                        >
                            <span className="min-w-0">
                                <span className="block truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{locale === "fa" && city.name === "Tehran" ? "تهران" : city.name}</span>
                                <span className="block truncate text-xs text-slate-500 dark:text-slate-400">{locale === "fa" && city.country === "Iran" ? "ایران" : city.country}</span>
                            </span>
                        </button>
                    ))}
                </div>
            )}
        </section>
    );
}
