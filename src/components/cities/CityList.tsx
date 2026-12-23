import { useState } from "react";
import CityCard from "./CityCard";
import type { City, CityWeatherData } from "@/types/types";
import { useLocale } from "@/i18n/LocaleProvider";
import { useWeatherFormat } from "@/hooks/useWeatherFormat";

interface CityListProps {
    data: CityWeatherData[];
    onRemove: (city: City) => void;
    favorites: CityWeatherData[];
    onSelectCity: (city: City) => void;
    onToggle: (item: CityWeatherData) => void;
}

export default function CityList({ data, favorites, onSelectCity, onToggle, onRemove }: CityListProps) {
    const { t } = useLocale();
    const fmt = useWeatherFormat();
    const [onlyFavorites, setOnlyFavorites] = useState(false);
    if (!data.length) return null;

    const showFavorites = onlyFavorites && favorites.length > 0;
    return (
        <section aria-label={t("savedCities")}>
            <div className="mb-3 flex gap-4 border-b border-blue-200 text-sm font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">
                <button type="button" aria-pressed={!showFavorites} onClick={() => setOnlyFavorites(false)}
                    className="border-b-2 border-transparent pb-3 transition aria-pressed:border-blue-600 aria-pressed:text-blue-700 dark:aria-pressed:text-blue-300">
                    {t("allCities")} ({fmt.number(data.length, 0)})
                </button>
                <button type="button" aria-pressed={showFavorites} disabled={!favorites.length} onClick={() => setOnlyFavorites(true)}
                    className="border-b-2 border-transparent pb-3 transition aria-pressed:border-blue-600 aria-pressed:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50 dark:aria-pressed:text-blue-300">
                    {t("favorites")} ({fmt.number(favorites.length, 0)})
                </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {data.filter(item => !showFavorites || favorites.some(entry => entry.city.id === item.city.id)).map(item => (
                    <CityCard onRemove={onRemove} key={item.city.id} item={item} favorite={favorites.some(entry => entry.city.id === item.city.id)}
                        onSelectCity={onSelectCity} onToggle={onToggle} />
                ))}
            </div>
        </section>
    );
}
