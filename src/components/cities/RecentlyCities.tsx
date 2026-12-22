import { Clock } from "lucide-react";
import type { City } from "@/types/types";
import { useLocale } from "@/i18n/LocaleProvider";

interface RecentlyCitiesProps {
    cities: City[];
    onSelectCity: (city: City) => void;
}

export default function RecentlyCities({ cities, onSelectCity }: RecentlyCitiesProps) {
    const { t } = useLocale();
    if (!cities.length) return null;
    return (
        <section aria-label={t("recentlyViewed")} className="flex flex-wrap items-center gap-2">
            <h2 className="me-2 flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                <Clock size={16} /> {t("recentlyViewed")}
            </h2>
            {cities.map(city => (
                <button type="button" key={city.id} onClick={() => onSelectCity(city)}
                    className="max-w-full truncate rounded-full border border-blue-100 bg-white px-4 py-2 text-sm text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:bg-slate-800">
                    {city.name} <span className="text-xs text-slate-500 dark:text-slate-400">{city.country}</span>
                </button>
            ))}
        </section>
    );
}
