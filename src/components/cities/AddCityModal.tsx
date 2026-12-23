"use client";

import { Check, MapPin, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { CitiesBannerProps, City } from "@/types/types";
import { getWeather, searchCities } from "@/services/weather";
import { useLocale } from "@/i18n/LocaleProvider";

export default function AddCityModal({ onAddCity, handleAddCity }: CitiesBannerProps) {
    const { t, locale } = useLocale();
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
                const results = await searchCities(query.trim(), locale);
                if (!active) return;
                setCities(results);
                setMessage(results.length ? "" : t("noSearchResults"));
            } catch {
                if (active) setMessage(t("searchFailed"));
            }
        }, 300);
        return () => {
            active = false;
            clearTimeout(timer);
        };
    }, [query, locale, t]);

    async function saveCity() {
        if (!selected || saving) return;
        setSaving(true);
        try {
            const weather = await getWeather(selected.latitude, selected.longitude);
            if (!dialog.current?.open) return;
            handleAddCity?.({ ...weather, city: selected });
            onAddCity?.(false);
        } catch {
            setMessage(t("weatherLoadFailed"));
            setSaving(false);
        }
    }

    return (
        <dialog ref={dialog} onCancel={() => onAddCity?.(false)} aria-labelledby="add-city-title"
            onClick={event => { if (event.target === event.currentTarget) onAddCity?.(false); }}
            className="m-auto max-h-[90dvh] w-11/12 max-w-md rounded-3xl bg-white p-0 text-slate-900 shadow-xl backdrop:bg-blue-950/40 backdrop:backdrop-blur-sm dark:bg-slate-900 dark:text-slate-100">
            <div className="space-y-4 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                    <MapPin className="text-blue-600 dark:text-blue-400" />
                    <h2 id="add-city-title" className="flex-1 text-xl font-semibold">{t("addCityTitle")}</h2>
                    <button type="button" aria-label={t("close")} onClick={() => onAddCity?.(false)}
                        className="rounded-full bg-slate-50 p-2 transition hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-[#1e293b]"><X size={18} /></button>
                </div>
                <label className="flex items-center gap-2 rounded-xl border border-blue-100 bg-slate-50 px-3 py-3 transition focus-within:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:focus-within:border-blue-500">
                    <Search size={18} className="text-slate-500 dark:text-slate-400" />
                    <input autoFocus aria-label={t("findCity")} placeholder={t("searchForCity")} disabled={saving}
                        className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
                        value={query} onChange={event => {
                            const value = event.target.value;
                            setQuery(value);
                            setCities([]);
                            setSelected(null);
                            setMessage(value.trim().length >= 2 ? t("searching") : "");
                        }} />
                </label>
                <p role="status" aria-live="polite" className="text-sm text-slate-500 empty:hidden dark:text-slate-400">
                    {query.trim().length < 2 ? t("enterTwoCharacters") : message}
                </p>
                <div className="max-h-[38dvh] overflow-y-auto empty:hidden">
                    {cities.map(city => (
                        <button type="button" key={city.id} disabled={saving} aria-pressed={selected?.id === city.id}
                            onClick={() => setSelected(city)}
                            className="flex w-full items-center gap-3 rounded-xl p-3 text-start transition hover:bg-slate-50 aria-pressed:bg-blue-50 dark:hover:bg-[#1e293b] dark:aria-pressed:bg-[#1e3a8a]">
                            <MapPin size={17} className="shrink-0 text-blue-500 dark:text-blue-300" />
                            <span className="min-w-0 flex-1 text-sm">{city.name}
                                <span className="block text-xs text-slate-500 dark:text-slate-300">{city.country}</span>
                            </span>
                            {selected?.id === city.id && <Check size={18} className="text-blue-600 dark:text-blue-200" />}
                        </button>
                    ))}
                </div>
                <div className="flex justify-end gap-2 border-t border-slate-100 pt-4 text-sm dark:border-slate-700">
                    <button type="button" onClick={() => onAddCity?.(false)}
                        className="rounded-full px-4 py-3 transition hover:bg-slate-50 dark:hover:bg-[#1e293b]">{t("cancel")}</button>
                    <button type="button" disabled={!selected || saving} onClick={saveCity}
                        className="rounded-full bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">
                        {saving ? t("saving") : t("addCity")}
                    </button>
                </div>
            </div>
        </dialog>
    );
}
