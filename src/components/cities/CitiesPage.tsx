"use client";

import { useEffect, useState } from "react";
import { storageKey, useAccount } from "@/components/account/AccountProvider";
import CitiesBanner from "./CitiesBanner";
import CityList from "./CityList";
import RecentlyCities from "./RecentlyCities";
import SearchCities from "./SearchCities";
import AddCityModal from "./AddCityModal";
import type { City, CityWeatherData } from "@/types/types";
import { getWeather, searchCities } from "@/services/weather";
import { useLocale } from "@/i18n/LocaleProvider";

interface CitiesPageProps {
    recentCities: City[];
    onSelectCity: (city: City | string) => void;
}

function uniqueCities(items: CityWeatherData[]) {
    return Array.from(new Map(items.map(item => [item.city.id, item])).values());
}

export default function CitiesPage({ recentCities, onSelectCity }: CitiesPageProps) {
    const { t, locale } = useLocale();
    const userId = useAccount()?.id;
    const savedKey = storageKey("cities", userId);
    const favoritesKey = storageKey("cities2", userId);
    const [isOpen, setIsOpen] = useState(false);
    const [cities, setCities] = useState<CityWeatherData[]>([]);
    const [favorites, setFavorites] = useState<CityWeatherData[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [storageError, setStorageError] = useState(false);

    useEffect(() => {
        let active = true;
        const timer = setTimeout(async () => {
            try {
                const saved = JSON.parse(localStorage.getItem(savedKey) ?? "[]");
                const starred = uniqueCities(JSON.parse(localStorage.getItem(favoritesKey) ?? "[]"));
                const all = uniqueCities([...saved, ...starred]);
                setCities(all);
                setFavorites(starred);
                setIsLoaded(true);

                // Refresh saved weather in small batches; keep cached data if offline.
                for (let i = 0; active && i < all.length; i += 3) {
                    await Promise.all(all.slice(i, i + 3).map(async item => {
                        const { city } = item;
                        const weather = await getWeather(city.latitude, city.longitude).catch(() => null);
                        if (!active || !weather) return;
                        const update = (entries: CityWeatherData[]) => entries.map(entry =>
                            entry.city.id === city.id ? { ...weather, city } : entry
                        );
                        setCities(update);
                        setFavorites(update);
                    }));
                }
            } catch {
                setStorageError(true);
            }
        }, 0);
        return () => { active = false; clearTimeout(timer); };
    }, [savedKey, favoritesKey]);

    useEffect(() => {
        if (!isLoaded) return;
        try {
            localStorage.setItem(savedKey, JSON.stringify(cities));
            localStorage.setItem(favoritesKey, JSON.stringify(favorites));
        } catch {
            console.warn("Could not save cities to browser storage.");
        }
    }, [cities, favorites, isLoaded, savedKey, favoritesKey]);

    function handleAddCity(item: CityWeatherData) {
        setCities(previous => uniqueCities([...previous, item]));
        setFavorites(previous => previous.map(entry => entry.city.id === item.city.id ? item : entry));
    }

    function removeCity(city: City) {
        if (!window.confirm(t("removeCityConfirm").replace("{city}", city.name))) return;
        setCities(previous => previous.filter(entry => entry.city.id !== city.id));
        setFavorites(previous => previous.filter(entry => entry.city.id !== city.id));
    }

    function toggleFavorite(item: CityWeatherData) {
        handleAddCity(item);
        setFavorites(previous => previous.some(entry => entry.city.id === item.city.id)
            ? previous.filter(entry => entry.city.id !== item.city.id)
            : [item, ...previous]);
    }

    async function quickAdd(name: string) {
        const [city] = await searchCities(name, locale);
        if (!city) return t("noCityFound");
        const weather = await getWeather(city.latitude, city.longitude);
        const item = { ...weather, city };
        handleAddCity(item);
        setFavorites(previous => uniqueCities([...previous, item]));
        return t("savedCityNotice").replace("{city}", city.name);
    }

    return (
        <div className="space-y-4 font-sans text-[var(--ink)] sm:space-y-5 [&_button:enabled]:cursor-pointer">
            <CitiesBanner onAddCity={setIsOpen} />
            {storageError && <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">{t("browserStorageUnavailable")}</p>}
            <RecentlyCities cities={recentCities} onSelectCity={onSelectCity} />
            <CityList onRemove={removeCity} data={cities} favorites={favorites}
                onToggle={toggleFavorite} onSelectCity={onSelectCity} />
            <SearchCities onQuickAdd={quickAdd} favorites={favorites} onExplore={onSelectCity} />
            {isOpen && <AddCityModal onAddCity={setIsOpen} handleAddCity={handleAddCity} />}
        </div>
    );
}
