"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, X } from "lucide-react";
import { getWeatherIcon } from "@/hooks/useWeather";
import { getWeather, searchCities } from "@/services/weather";
import type { CityWeatherData } from "@/types/types";

interface CitySearchModalProps {
    query: string;
    onClose: () => void;
}

export default function CitySearchModal({ query, onClose }: CitySearchModalProps) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [result, setResult] = useState<(CityWeatherData & {
        WeatherIcon: ReturnType<typeof getWeatherIcon>;
    }) | null>(null);
    const [message, setMessage] = useState("Searching…");

    useEffect(() => {
        const modal = dialog.current;
        modal?.showModal();
        let closed = false;

        async function loadCity() {
            try {
                // ابتدا مختصات مکان را پیدا می‌کنیم، سپس آب‌وهوای همان نقطه را می‌گیریم.
                const cities = await searchCities(query);
                if (closed) return;
                const city = cities.find(item => item.name.toLowerCase() === query.toLowerCase()) ?? cities[0];
                if (!city) {
                    setMessage("No matching location found. Try another name.");
                    return;
                }

                const weather = await getWeather(city.latitude, city.longitude);
                if (closed) return;
                const { weather_code, is_day } = weather.current;
                setResult({ ...weather, city, WeatherIcon: getWeatherIcon(weather_code, is_day) });
            } catch {
                if (!closed) setMessage("Couldn’t load weather. Please try again.");
            }
        }

        loadCity();
        return () => {
            closed = true;
            modal?.close();
        };
    }, [query]);

    const current = result?.current;

    return (
        <dialog
            ref={dialog}
            aria-labelledby="location-title"
            onCancel={onClose}
            onClick={event => {
                if (event.target === event.currentTarget) onClose();
            }}
            className="m-auto w-11/12 max-w-md rounded-2xl bg-white p-0 text-blue-950 shadow-xl backdrop:bg-slate-950/40"
        >
            <div className="space-y-5 p-5">
                <div className="flex items-center gap-3">
                    <MapPin className="shrink-0 text-blue-600" />
                    <h2 id="location-title" className="flex-1 wrap-anywhere text-lg font-semibold">
                        {result ? result.city.name : query}
                    </h2>
                    <button onClick={onClose} aria-label="Close" className="rounded-full p-2 hover:bg-blue-50">
                        <X size={20} />
                    </button>
                </div>

                <div aria-live="polite">
                    {result && current ? (
                        <>
                            <div className="flex items-center justify-between gap-3 rounded-xl bg-blue-50 p-4">
                                <div>
                                    <p className="text-sm text-blue-700">{result.city.country}</p>
                                    <p className="text-4xl font-semibold">{current.temperature_2m}°C</p>
                                    <p className="text-sm">Feels like {current.apparent_temperature}°C</p>
                                </div>
                                <result.WeatherIcon size={56} className="text-blue-600" />
                            </div>
                            <dl className="mt-4 grid grid-cols-2 gap-2 text-sm [&_dt]:text-slate-500 [&_dd]:text-right">
                                <dt>Humidity</dt><dd>{current.relative_humidity_2m}%</dd>
                                <dt>Wind speed</dt><dd>{current.wind_speed_10m} km/h</dd>
                                <dt>Time zone</dt><dd>{result.timezone}</dd>
                                <dt>Coordinates</dt>
                                <dd>{result.city.latitude.toFixed(2)}, {result.city.longitude.toFixed(2)}</dd>
                            </dl>
                        </>
                    ) : (
                        <p className="text-sm text-slate-600">{message}</p>
                    )}
                </div>
            </div>
        </dialog>
    );
}
