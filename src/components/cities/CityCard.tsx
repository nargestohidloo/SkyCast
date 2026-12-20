import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import { createElement } from "react";
import { Heart, Trash2, Droplets, Wind } from "lucide-react";
import { getWeatherIcon } from "@/hooks/useWeather";
import type { City, CityWeatherData } from "@/types/types";

interface CityCardProps {
    item: CityWeatherData;
    onRemove: (city: City) => void;
    favorite: boolean;
    onSelectCity: (city: City) => void;
    onToggle: (item: CityWeatherData) => void;
}

export default function CityCard({ item, favorite, onSelectCity, onToggle, onRemove }: CityCardProps) {
    const fmt = useWeatherFormat();
    const { city, current, daily } = item;
    return (
        <article className="relative rounded-2xl border border-[#dce8f7] bg-gradient-to-br from-white via-[#f9fbff] to-[#edf4ff] shadow-[0_5px_20px_rgba(47,91,145,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_12px_28px_rgba(47,91,145,0.13)]">
            <button onClick={() => onSelectCity(city)} className="block w-full rounded-2xl p-5 text-left">
                <span className="block truncate pr-20 text-lg font-semibold">{city.name}</span>
                <span className="block truncate pr-20 text-sm text-slate-500">{city.country}</span>
                <span className="block text-xs text-slate-500">{current.time.slice(0, 10) + " " + fmt.time(current.time)} local</span>
                <span className="my-4 flex items-center justify-between gap-2">
                    <span>
                        <span className="block text-4xl font-medium tracking-tight">{Math.round(fmt.temp(current.temperature_2m))}{fmt.degree}</span>
                        <span className="text-xs text-slate-600">Feels like {Math.round(fmt.temp(current.apparent_temperature))}°</span>
                    </span>
                    <span className="flex flex-col items-center gap-1 text-xs text-slate-600">
                        {createElement(getWeatherIcon(current.weather_code, current.is_day), {
                            size: 44, strokeWidth: 1.6,
                            className: current.is_day ? "text-sky-600" : "text-indigo-500",
                        })}
                        H {Math.round(fmt.temp(daily.temperature_2m_max[0]))}° · L {Math.round(fmt.temp(daily.temperature_2m_min[0]))}°
                    </span>
                </span>
                <span className="flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3 text-sm text-slate-600">
                    <span className="flex items-center gap-1"><Droplets size={16} /> {current.relative_humidity_2m}%</span>
                    <span className="flex items-center gap-1"><Wind size={16} /> {fmt.wind(current.wind_speed_10m)}</span>
                </span>
            </button>
            <button aria-label={`Remove ${city.name}`} onClick={() => onRemove(city)}
                className="absolute right-12 top-3 rounded-full p-2.5 text-slate-500 hover:text-rose-500">
                <Trash2 size={17} />
            </button>
            <button aria-label={`Favorite ${city.name}`} aria-pressed={favorite} onClick={() => onToggle(item)}
                className="absolute right-3 top-3 rounded-full p-2.5 text-slate-400 hover:bg-rose-50 aria-pressed:text-rose-500">
                <Heart size={20} fill={favorite ? "currentColor" : "none"} />
            </button>
        </article>
    );
}
