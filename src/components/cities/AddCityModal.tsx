"use client";

import { Check, MapPin, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { CitiesBannerProps, City } from "@/types/types";
import { getWeather, searchCities } from "@/services/weather";

export default function AddCityModal({ onAddCity, handleAddCity }: CitiesBannerProps) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [query, setQuery] = useState("");
    const [cities, setCities] = useState<City[]>([]);
    const [selected, setSelected] = useState<City | null>(null);
    const [message, setMessage] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const modal = dialog.current;
        modal?.showModal();
        return () => modal?.close();
    }, []);

    useEffect(() => {
        if (query.trim().length < 2) return;
        let active = true;
        const timer = setTimeout(async () => {
            try {
                const results = await searchCities(query.trim());
                if (!active) return;
                setCities(results);
                setMessage(results.length ? "" : "No results. Try another city.");
            } catch {
                if (active) setMessage("Search failed. Please try again.");
            }
        }, 300);
        return () => {
            active = false;
            clearTimeout(timer);
        };
    }, [query]);

    async function saveCity() {
        if (!selected || saving) return;
        setSaving(true);
        try {
            const weather = await getWeather(selected.latitude, selected.longitude);
            if (!dialog.current?.open) return;
            handleAddCity?.({ ...weather, city: selected });
            onAddCity?.(false);
        } catch {
            setMessage("Couldn’t load weather. Please try again.");
            setSaving(false);
        }
    }

    return (
        <dialog ref={dialog} onCancel={() => onAddCity?.(false)} aria-labelledby="add-city-title"
            onClick={event => { if (event.target === event.currentTarget) onAddCity?.(false); }}
            className="m-auto max-h-[90dvh] w-11/12 max-w-md rounded-3xl bg-white p-0 text-slate-900 shadow-xl backdrop:bg-blue-950/40 backdrop:backdrop-blur-sm">
            <div className="space-y-4 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                    <MapPin className="text-blue-600" />
                    <h2 id="add-city-title" className="flex-1 text-xl font-semibold">Add a city</h2>
                    <button aria-label="Close" onClick={() => onAddCity?.(false)} className="rounded-full bg-slate-50 p-2 hover:bg-blue-50"><X size={18} /></button>
                </div>
                <label className="flex items-center gap-2 rounded-xl border border-blue-100 bg-slate-50 px-3 py-3 focus-within:border-blue-400">
                    <Search size={18} className="text-slate-500" />
                    <input aria-label="Find a city" placeholder="Search for a city" disabled={saving}
                        className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                        value={query} onChange={event => {
                            const value = event.target.value;
                            setQuery(value);
                            setCities([]);
                            setSelected(null);
                            setMessage(value.trim().length >= 2 ? "Searching…" : "");
                        }} />
                </label>
                <p role="status" className="text-sm text-slate-500 empty:hidden">
                    {query.trim().length < 2 ? "Enter at least two characters." : message}
                </p>
                <div className="max-h-[38dvh] overflow-y-auto empty:hidden">
                    {cities.map(city => (
                        <button key={city.id} disabled={saving} aria-pressed={selected?.id === city.id}
                            onClick={() => setSelected(city)}
                            className="flex w-full items-center gap-3 rounded-xl p-3 text-left hover:bg-slate-50 aria-pressed:bg-blue-50">
                            <MapPin size={17} className="shrink-0 text-blue-500" />
                            <span className="min-w-0 flex-1 text-sm">{city.name}
                                <span className="block text-xs text-slate-500">{city.country}</span>
                            </span>
                            {selected?.id === city.id && <Check size={18} className="text-blue-600" />}
                        </button>
                    ))}
                </div>
                <div className="flex justify-end gap-2 border-t border-slate-100 pt-4 text-sm">
                    <button onClick={() => onAddCity?.(false)} className="rounded-full px-4 py-3 hover:bg-slate-50">Cancel</button>
                    <button disabled={!selected || saving} onClick={saveCity}
                        className="rounded-full bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 disabled:opacity-50">
                        {saving ? "Saving…" : "Add City"}
                    </button>
                </div>
            </div>
        </dialog>
    );
}
