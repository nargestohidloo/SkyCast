
import { CitiesBannerProps } from "@/types/types";
import { MapPin, Search, Plus } from "lucide-react";

const MyData = ["Tehran", "London", "Tokyo", "Paris", "New York", "Dubai"];

export default function SearchCities({ handleAddCity3 }: CitiesBannerProps) {
    return (
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm max-lg:p-4">

            {/* Header */}
            <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-500">
                    <MapPin size={21} strokeWidth={1.8} />
                </div>

                <div>
                    <h3 className="text-base font-semibold text-slate-800">
                        Quick Add
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                        Find and add your favorite cities
                    </p>
                </div>
            </div>

            {/* Search */}
            <div className="mb-6 flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 transition-all focus-within:border-sky-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-50">
                <Search size={18} className="shrink-0 text-slate-400" />

                <input
                    type="text"
                    placeholder="Search for a city..."
                    className="h-full w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
            </div>

            {/* Popular Cities */}
            <div>
                <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-700">
                        Popular Cities
                    </span>

                    <span className="text-xs text-slate-400">
                        {MyData.length} cities
                    </span>
                </div>

                <div className="flex max-h-[126px] flex-col gap-2 overflow-y-auto pr-1">
                    {MyData.map((val) => (
                        <button
                            key={val}
                            className="group flex w-full shrink-0 items-center justify-between rounded-xl border border-slate-100 bg-white px-3 py-2.5 transition-colors hover:border-sky-100 hover:bg-sky-50/60"
                        >
                            <span className="flex items-center gap-2.5">
                                <MapPin
                                    size={15}
                                    className="text-slate-400 transition-colors group-hover:text-sky-500"
                                />
                                <span className="text-sm font-medium text-slate-600 transition-colors group-hover:text-sky-700">
                                    {val}
                                </span>
                            </span>

                            <span
                                onClick={() => {
                                    handleAddCity3?.(val);
                                }}
                                className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-all group-hover:bg-sky-100 group-hover:text-sky-600">
                                <Plus size={16} />

                            </span>
                        </button>
                    ))}
                </div>
            </div>

        </div>
    );
}
