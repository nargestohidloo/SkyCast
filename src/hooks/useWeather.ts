
"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { storageKey, useAccount } from "@/components/account/AccountProvider";
import { readPreferences } from "./usePreferences";
import { getAirQuality, getWeather, localizeCity, searchCities } from "@/services/weather";
import type { AirQuality, HourlyAQI, MyCity, WeatherApiData } from "../types/types";
import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, CloudSun, Moon, Sun, } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";

// انتخاب آیکون متناسب با وضعیت آب‌وهوا
export function getWeatherIcon(code: number, isDay?: number): LucideIcon {
    switch (code) {
        case 0:
            return isDay ? Sun : Moon;

        case 1:
        case 2:
            return isDay ? CloudSun : Cloud;

        case 3:
            return Cloud;

        case 45:
        case 48:
            return CloudFog;

        case 51:
        case 53:
        case 55:
        case 56:
        case 57:
            return CloudDrizzle;

        case 61:
        case 63:
        case 65:
        case 66:
        case 67:
        case 80:
        case 81:
        case 82:
            return CloudRain;

        case 71:
        case 73:
        case 75:
        case 77:
        case 85:
        case 86:
            return CloudSnow;

        case 95:
        case 96:
        case 99:
            return CloudLightning;

        default:
            return Cloud;
    }
}

export function useWeather(includeAir = true) {
    const { t, locale } = useLocale();
    const userId = useAccount()?.id;
    const activeCityKey = storageKey("skycast.activeCity", userId);
    const [city, setCity] = useState<MyCity>();
    const [data, setData] = useState<WeatherApiData>();
    const [air, setAir] = useState<{ current: AirQuality; hourly: HourlyAQI }>();
    const [airLoading, setAirLoading] = useState(includeAir);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [isCityModalOpen, setIsCityModalOpen] = useState(false);
    const request = useRef(0);
    const airRequest = useRef(0);
    const lastTarget = useRef<MyCity | string | null>(null);

    // فقط آخرین درخواست می‌تواند اطلاعات شهر را تغییر بدهد.
    const load = useCallback(async (target: MyCity | string) => {
        lastTarget.current = target;
        const id = ++request.current;
        setLoading(true);
        setError("");
        setAir(undefined);
        setAirLoading(includeAir);
        const airId = ++airRequest.current;
        try {
            const location = typeof target === "string"
                ? (await searchCities(target, locale))[0]
                : await localizeCity({ ...target, country: target.country ?? "" }, locale);
            if (request.current !== id) return;
            if (!location) {
                setError(t("cityNotFoundError"));
                setAirLoading(false);
                return;
            }
            const weather = await getWeather(location.latitude, location.longitude);
            if (request.current !== id) return;
            setCity(location);
            setData(weather);
            // صفحه Home شهر فعال را ذخیره می‌کند تا Reports همان شهر را دنبال کند.
            if (includeAir) {
                try {
                    localStorage.setItem(activeCityKey, JSON.stringify(location));
                    window.dispatchEvent(new Event("skycast.activeCity.changed"));
                } catch {
                    // Weather data should remain usable when browser storage is unavailable.
                }
            }
            setIsCityModalOpen(false);
            if (includeAir) {
                getAirQuality(location.latitude, location.longitude)
                    .then(result => { if (airRequest.current === airId) setAir(result); })
                    .catch(() => { if (airRequest.current === airId) setAir(undefined); })
                    .finally(() => { if (airRequest.current === airId) setAirLoading(false); });
            } else {
                setAirLoading(false);
            }
        } catch {
            if (request.current === id) {
                setError(t("weatherRequestFailed"));
                setAirLoading(false);
            }
        } finally {
            if (request.current === id) setLoading(false);
        }
    }, [activeCityKey, includeAir, locale, t]);

    useEffect(() => {
        const readActiveCity = () => {
            try {
                const saved = localStorage.getItem(activeCityKey);
                return saved ? JSON.parse(saved) as MyCity : null;
            } catch {
                return null;
            }
        };
        const syncActiveCity = () => {
            const selectedCity = readActiveCity();
            if (selectedCity) load(selectedCity);
        };

        // Restore the last city selected by the user on both Home and Reports.
        // Use the configured default only when no active city has been saved.
        const timer = setTimeout(() => {
            load(readActiveCity() ?? readPreferences(userId).home);
        }, 0);

        // Home (includeAir=true) writes this event itself after loading a city.
        // Listening to the same event here would trigger an endless reload loop.
        // Only secondary weather views should react to the active-city event.
        if (!includeAir) {
            window.addEventListener("skycast.activeCity.changed", syncActiveCity);
            window.addEventListener("storage", syncActiveCity);
        }
        return () => {
            clearTimeout(timer);
            if (!includeAir) {
                window.removeEventListener("skycast.activeCity.changed", syncActiveCity);
                window.removeEventListener("storage", syncActiveCity);
            }
        };
    }, [load, userId, includeAir, activeCityKey]);

    function handleSearch() {
        if (searchQuery.trim()) load(searchQuery.trim());
    }

    const weather = data?.current ?? null;
    const daily = data?.daily ?? null;
    return {
        weather, daily, loading, error, airLoading,
        retry: () => load(lastTarget.current ?? city ?? readPreferences(userId).home),
        cityName: city?.name,
        city,
        hourly: data?.hourly ?? null,
        timezone: data?.timezone ?? null,
        airQuality: air?.current ?? null,
        aqi: air?.hourly ?? null,
        isCityModalOpen, setIsCityModalOpen,
        searchQuery, setSearchQuery, handleSearch,
        handleSelectCity: load,
        WeatherIcon: weather ? getWeatherIcon(weather.weather_code, weather.is_day) : undefined,
        DailyIcon: daily?.weather_code.map(code => getWeatherIcon(code, 1)),
    };
}
