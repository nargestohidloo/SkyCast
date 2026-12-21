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
        <section className="flex flex-wrap items-center gap-2">
            <h2 className="me-2 flex items-center gap-2 text-sm font-medium text-slate-600">
                <Clock size={16} /> {t("recentlyViewed")}
            </h2>
            {cities.map(city => (
                <button key={city.id} onClick={() => onSelectCity(city)}
                    className="max-w-full truncate rounded-full border border-blue-100 bg-white px-4 py-2 text-sm hover:border-blue-400">
                    {city.name} <span className="text-xs text-slate-500">{city.country}</span>
                </button>
            ))}
        </section>
    );
}
