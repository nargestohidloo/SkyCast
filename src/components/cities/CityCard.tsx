
import { CityCardProps } from "@/types/types";
import { Heart, MapPin, ThermometerSun, Droplets, Wind } from "lucide-react";

export default function CityCard({ data,  onRemoveCity }: CityCardProps) {
    return (
        <div className="w-full  overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-pink-100 bg-gradient-to-r from-pink-50 via-white to-rose-50 p-4">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">
                        Favorite Cities
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                        Your favorite places around the world
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-sm">
                    <Heart size={17} className="fill-rose-400 text-rose-400" />
                    <span className="font-bold text-slate-700">
                        {data.length}
                    </span>
                </div>
            </div>

            {data.length > 0  ? (
                <div className="grid max-h-[250px] overflow-y-auto  grid-cols-1 gap-2 p-3 sm:grid-cols-2 xl:grid-cols-3">
                    {data.map((val) => (
                        <div
                            key={val.city.id}
                            className="group h-[220px] mt-2 relative overflow-hidden rounded-2xl border border-sky-100 bg-gradient-to-br from-white via-sky-50 to-blue-100 p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-sky-200/30 blur-2xl" />

                            <div className="relative flex items-start justify-between">
                                <div>
                                    <div className="flex items-center gap-1 text-xs text-slate-400">
                                        <MapPin size={12} />
                                        {val.city.country}
                                    </div>

                                    <h3 className="mt-1 text-lg font-bold text-slate-800">
                                        {val.city.name}
                                    </h3>
                                </div>

                                <Heart
                                    size={19}
                                    className="fill-rose-400 text-rose-400"
                                    onClick={() => onRemoveCity(val.city.id)}
                                />
                            </div>

                            <div className="relative my-4 flex items-center justify-between">
                                <div>
                                    <p className="text-3xl font-bold text-slate-800">
                                        {Math.round(val.current.temperature_2m)}°
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Feels like {Math.round(val.current.apparent_temperature)}°
                                    </p>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-sky-500 shadow-sm">
                                    <ThermometerSun size={26} />
                                </div>
                            </div>

                            <div className="relative grid grid-cols-2 gap-2">
                                <div className="flex items-center gap-2 rounded-xl bg-white/80 p-2">
                                    <Droplets size={16} className="text-blue-500" />
                                    <div>
                                        <p className="text-[10px] text-slate-400">Humidity</p>
                                        <p className="text-xs font-bold text-slate-700">
                                            {val.current.relative_humidity_2m}%
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 rounded-xl bg-white/80 p-2">
                                    <Wind size={16} className="text-sky-500" />
                                    <div>
                                        <p className="text-[10px] text-slate-400">Wind</p>
                                        <p className="text-xs font-bold text-slate-700">
                                            {val.current.wind_speed_10m} km/h
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
            ) : (
                <div className="flex flex-col items-center justify-center px-5 py-10 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-rose-50">
                        <Heart
                            size={36}
                            strokeWidth={1.5}
                            className="text-rose-400"
                        />
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-slate-800">
                        No favorite cities yet
                    </h3>

                    <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
                        You have not added any cities to your favorites yet.
                        Explore your saved cities and tap the heart to add your favorites!
                    </p>
                </div>
            )}
        </div>
    );
}
