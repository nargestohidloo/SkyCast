import { useState } from "react";
import { Check, LoaderCircle, Plus } from "lucide-react";
import CitySkyline, { type Destination } from "./CitySkyline";
import type { CityWeatherData } from "@/types/types";
import { useLocale } from "@/i18n/LocaleProvider";

const destinations: [Destination, string][] = [
    ["Tehran", "Iran"], ["London", "United Kingdom"], ["Tokyo", "Japan"],
    ["Paris", "France"], ["New York", "United States"], ["Dubai", "United Arab Emirates"],
];

interface SearchCitiesProps {
    onQuickAdd: (name: string) => Promise<string>;
    favorites: CityWeatherData[];
    onExplore: (name: string) => void;
}

export default function SearchCities({ onQuickAdd, favorites, onExplore }: SearchCitiesProps) {
    const { t, locale } = useLocale();
    const [message, setMessage] = useState("");
    const [pending, setPending] = useState("");

    async function add(name: string) {
        if (pending) return;
        setPending(name);
        setMessage("");
        try {
            setMessage(await onQuickAdd(name));
        } catch {
            setMessage(t("cityAddFailed"));
        } finally {
            setPending("");
        }
    }

    return (
        <section aria-labelledby="explore-cities-title">
            <div className="mb-4">
                <h2 id="explore-cities-title" className="text-xl font-semibold tracking-tight">{t("exploreCities")}</h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t("exploreCitiesDescription")}</p>
            </div>
            <p role="status" aria-live="polite" className="mb-3 text-sm text-blue-700 empty:hidden dark:text-blue-300">{message}</p>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
                {destinations.map(([name, country]) => {
                    const saved = favorites.some(({ city }) => city.country === country && city.name.replace(/ City$/, "") === name);
                    return (
                        <article key={name} className="group relative overflow-hidden rounded-2xl border border-[#cbdcf1] bg-[#f5f8fe] shadow-[0_8px_24px_rgba(41,76,122,0.10)] transition-all duration-300 hover:-translate-y-1 hover:border-[#9bbce5] hover:bg-white hover:shadow-[0_16px_34px_rgba(41,76,122,0.16)] dark:border-[#344b66] dark:bg-[#17283d] dark:hover:border-[#52739b] dark:hover:bg-[#1b3049]">
                            <button type="button" onClick={() => onExplore(name)}
                                className="block w-full rounded-2xl text-start focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-blue-500">
                                <span className="block overflow-hidden">
                                    <span className="block transition-transform duration-500 motion-safe:group-hover:scale-105">
                                        <CitySkyline name={name} />
                                    </span>
                                </span>
                                <span className="block p-3 sm:p-4 sm:pe-16">
                                    <span className="block font-semibold text-slate-900 dark:text-slate-100 sm:text-lg">{locale === "fa" ? ({ Tehran: "تهران", London: "لندن", Tokyo: "توکیو", Paris: "پاریس", "New York": "نیویورک", Dubai: "دبی" } as Record<string, string>)[name] ?? name : name}</span>
                                    <span className="block text-xs text-slate-500 dark:text-slate-400 sm:text-sm">{locale === "fa" ? ({ Iran: "ایران", "United Kingdom": "بریتانیا", Japan: "ژاپن", France: "فرانسه", "United States": "ایالات متحده", "United Arab Emirates": "امارات متحده عربی" } as Record<string, string>)[country] ?? country : country}</span>
                                </span>
                            </button>
                            <button type="button" disabled={saved || !!pending} onClick={() => add(name)}
                                aria-label={saved ? name + " · " + t("favorites") : t("favoriteCity") + " " + name}
                                aria-pressed={saved}
                                className="absolute right-2 top-2 rounded-full bg-white/95 p-2 text-blue-700 shadow-sm transition hover:bg-blue-600 hover:text-white disabled:cursor-default disabled:text-emerald-600 sm:top-auto sm:right-4 sm:bottom-5 rtl:right-auto rtl:left-2 sm:rtl:right-auto sm:rtl:left-4 sm:bg-blue-50 sm:p-2.5 sm:shadow-none dark:bg-slate-900/95 dark:text-blue-300 dark:disabled:text-emerald-400">
                                {saved ? <Check size={18} /> : pending === name ? <LoaderCircle className="animate-spin" size={18} /> : <Plus size={18} />}
                            </button>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
