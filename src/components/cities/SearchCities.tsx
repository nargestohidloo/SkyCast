import { useState } from "react";
import { Check, LoaderCircle, Plus, Search } from "lucide-react";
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
    const { t } = useLocale();
    const [query, setQuery] = useState("");
    const [message, setMessage] = useState("");
    const [pending, setPending] = useState("");

    async function add(name: string) {
        if (pending || !name.trim()) return;
        setPending(name.trim());
        setMessage("");
        try {
            setMessage(await onQuickAdd(name.trim()));
        } catch {
            setMessage(t("cityAddFailed"));
        } finally {
            setPending("");
        }
    }

    return (
        <section>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-semibold tracking-tight">{t("exploreCities")}</h2>
                    <p className="mt-1 text-sm text-slate-600">{t("exploreCitiesDescription")}</p>
                </div>
                <form onSubmit={event => { event.preventDefault(); add(query); }}
                    className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white p-1 ps-3 focus-within:border-blue-500 sm:w-60">
                    <Search size={16} className="shrink-0 text-slate-500" />
                    <input value={query} onChange={event => setQuery(event.target.value)} aria-label={t("cityToFavorite")}
                        placeholder={t("quickAddFavorite")} className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
                    <button aria-label={t("favoriteCity")} disabled={!!pending || !query.trim()}
                        className="rounded-lg bg-blue-600 p-2 text-white disabled:bg-blue-50 disabled:text-blue-600">
                        {pending ? <LoaderCircle size={18} className="animate-spin" /> : <Plus size={18} />}
                    </button>
                </form>
            </div>
            <p role="status" className="mb-3 text-sm text-blue-900 empty:hidden">{message}</p>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
                {destinations.map(([name, country]) => {
                    const saved = favorites.some(({city}) => city.country === country && city.name.replace(/ City$/, "") === name);
                    return (
                        <article key={name} className="group relative overflow-hidden rounded-2xl border border-[#cbdcf1] bg-[#f5f8fe] shadow-[0_8px_24px_rgba(41,76,122,0.10)] transition-all duration-300 hover:-translate-y-1 hover:border-[#9bbce5] hover:bg-white hover:shadow-[0_16px_34px_rgba(41,76,122,0.16)] dark:border-[#344b66] dark:bg-[#17283d] dark:hover:border-[#52739b] dark:hover:bg-[#1b3049]">
                            <button onClick={() => onExplore(name)} className="block w-full text-start focus-visible:outline-offset-[-3px]">
                                <span className="block overflow-hidden">
                                    <span className="block transition-transform duration-500 motion-safe:group-hover:scale-105">
                                        <CitySkyline name={name} />
                                    </span>
                                </span>
                                <span className="block p-3 sm:p-4 sm:pe-16">
                                    <span className="block font-semibold sm:text-lg">{name}</span>
                                    <span className="block text-xs text-slate-500 sm:text-sm">{country}</span>
                                </span>
                            </button>
                            <button disabled={saved || !!pending} onClick={() => add(name)}
                                aria-label={saved ? name + " · " + t("favorites") : t("favoriteCity") + " " + name}
                                className="absolute right-2 top-2 rounded-full bg-white/95 p-2 text-blue-700 shadow-sm hover:bg-blue-600 hover:text-white sm:top-auto sm:right-4 sm:bottom-5 rtl:right-auto rtl:left-2 sm:rtl:right-auto sm:rtl:left-4 sm:bg-blue-50 sm:p-2.5 sm:shadow-none">
                                {saved ? <Check size={18} /> : pending === name ? <LoaderCircle className="animate-spin" size={18} /> : <Plus size={18} />}
                            </button>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
