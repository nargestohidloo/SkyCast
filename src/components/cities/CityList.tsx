
import { Building2, Wind, Droplets, Star } from "lucide-react";
import { CitiesBannerProps } from "@/types/types";

export default function CityList({ data }: CitiesBannerProps) {
    return (
        <>
            {data && data.length > 0 ? (
                <div className="max-h-[210px] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
                    {/* چون وید مشخص نداره کش میاد پس رپ بزن */}
                    <div className="flex flex-wrap gap-2 ">
                        {data.map((val) => (
                            <div
                                key={val.city.id}
                                className="rounded-xl border w-[150px] border-slate-200 p-3 bg-blue-100/40"
                            >

                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold text-slate-800">
                                            {val.city.name}
                                        </h3>

                                        <p className="text-xs text-slate-500">
                                            {val.city.country}
                                        </p>
                                    </div>

                                    <Star size={19} className="text-slate-400" />
                                </div>

                                <div className="mt-4 flex items-center justify-between">

                                    <div>
                                        <p className="text-3xl font-bold text-slate-800">
                                            {Math.round(val.current.temperature_2m)}°
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Feels like {Math.round(val.current.apparent_temperature)}°
                                        </p>
                                    </div>

                                    <div className="text-right space-y-2">
                                        <div className="flex items-center justify-end gap-2">
                                            <Droplets size={16} className="text-blue-500" />
                                            <span className="text-sm text-slate-600">
                                                {val.current.relative_humidity_2m}%
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-end gap-2">
                                            <Wind size={16} className="text-blue-500" />
                                            <span className="text-sm text-slate-600">
                                                {val.current.wind_speed_10m} km/h
                                            </span>
                                        </div>
                                    </div>

                                </div>

                                <div className="mt-3 border-t border-slate-100 pt-3 flex justify-between text-xs text-slate-500">
                                    <span>
                                        H: {Math.round(val.daily.temperature_2m_max[0])}°
                                    </span>

                                    <span>
                                        L: {Math.round(val.daily.temperature_2m_min[0])}°
                                    </span>
                                </div>

                            </div>
                        ))}

                    </div>
                </div>

            ) : (
                <div className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm max-lg:gap-2 max-lg:p-4">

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
