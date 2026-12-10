
import { Building2, Wind, Droplets, Star, ThermometerSun } from "lucide-react";
import { CitiesBannerProps } from "@/types/types";

export default function CityList({ data, handleAddCity2 }: CitiesBannerProps) {
    return (
        <>
            {/* حتی اگر ارایه خالی باشه بازم مقدار صحیح میشه و کدهای داخلشو میخونه */}
            {/* اگه میخوای اینجوری نشه باید لنگش رو از 0 بیشتر کنی */}
            {/* حتی آرایه خالی [] هم در JavaScript مقدار truthy داره. */}
            {/* پس اگر data خالی باشه، باز هم شرط درست محسوب می‌شه و وارد بخش اول می‌شه. */}
            {data && data.length > 0 ? (

                <div className="max-h-[303px]  overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                    <div className="mb-6 flex items-center justify-between border-b border-slate-200/70 pb-4">
                        <div>
                            <h2 className="m-1 text-xl font-bold tracking-tight text-slate-800">
                                All Cities
                            </h2>
                            <p className="mt-1 text-xs text-slate-400">
                                Manage and explore your saved cities
                            </p>
                        </div>

                        <div className="flex items-center gap-2 rounded-xl border border-sky-100 bg-sky-50 px-3 py-2">
                            <Building2 size={16} className="text-sky-500" />
                            <span className="text-sm font-semibold text-sky-700">
                                {data.length}
                            </span>
                            <span className="text-xs text-sky-600">Cities</span>
                        </div>
                    </div>
                    <div className="flex  flex-wrap gap-3 p-1">
                        {data.map((val) => (
                            <div
                                key={val.city.id}
                                className="group w-[145px]  shrink-0 rounded-xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 p-2 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="min-w-0">
                                        <h3 className="truncate text-sm font-bold text-slate-800">
                                            {val.city.name}
                                        </h3>
                                        <p className="truncate text-[11px] text-slate-500">
                                            {val.city.country}
                                        </p>
                                    </div>

                                    <Star
                                        onClick={() => handleAddCity2?.(val)}
                                        size={16}
                                        className="shrink-0 text-slate-400 transition-colors hover:fill-amber-400 hover:text-amber-400"
                                    />
                                </div>

                                <div className="mt-0.5">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-2xl font-bold tracking-tight text-slate-800">
                                                {Math.round(val.current.temperature_2m)}°
                                            </p>
                                            <p className="mt-0.5 text-[10px] text-slate-500">
                                                Feels like {Math.round(val.current.apparent_temperature)}°
                                            </p>
                                        </div>

                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/80 text-blue-500 shadow-sm">
                                            <ThermometerSun size={19} />
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-0.5 space-y-0.5 rounded-lg bg-white/70 p-1.5">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1">
                                            <Droplets size={13} className="text-blue-500" />
                                            <span className="text-[10px] text-slate-500">Humidity</span>
                                        </div>
                                        <span className="text-[11px] font-semibold text-slate-700">
                                            {val.current.relative_humidity_2m}%
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1">
                                            <Wind size={13} className="text-sky-500" />
                                            <span className="text-[10px] text-slate-500">Wind</span>
                                        </div>
                                        <span className="text-[11px] font-semibold text-slate-700">
                                            {val.current.wind_speed_10m} km/h
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-0.5 flex items-center justify-between border-t border-blue-100 pt-1 text-[10px]">
                                    <span className="text-slate-500">
                                        H: <span className="font-bold text-slate-700">
                                            {Math.round(val.daily.temperature_2m_max[0])}°
                                        </span>
                                    </span>
                                    <span className="text-slate-500">
                                        L: <span className="font-bold text-slate-700">
                                            {Math.round(val.daily.temperature_2m_min[0])}°
                                        </span>
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="flex w-full h-[220px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm max-lg:gap-2 max-lg:p-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-500 max-lg:h-12 max-lg:w-12 max-lg:rounded-xl">
                        <Building2 className="size-[30px] max-lg:size-6" strokeWidth={1.7} />
                    </div>

                    <h3 className="text-lg font-semibold tracking-tight text-slate-800 max-lg:text-base">
                        All Cities
                    </h3>

                    <p className="max-w-sm text-sm leading-6 text-slate-500 max-lg:text-xs max-lg:leading-5">
                        Manage and explore all your added cities in one place.
                    </p>
                </div>
            )}
        </>
    );
}
