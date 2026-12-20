import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import ThemeSwitch from "@/components/layout/ThemeSwitch";
import { defaults, metrics, type Metric } from "@/hooks/usePreferences";
import { searchCities } from "@/services/weather";
import type { City } from "@/types/types";
import { Notice, Panel, Row, secondary, useSettings } from "./Shared";

export default function PreferencesPanel({ initialQuery }: { initialQuery: string }) {
    const { settings, t, change, notice } = useSettings();
    const [query, setQuery] = useState(initialQuery);
    const [matches, setMatches] = useState<City[]>([]);
    const [status, setStatus] = useState<"searching" | "none" | "error" | "idle">(initialQuery ? "searching" : "idle");

    useEffect(() => {
        if (query.trim().length < 2) return;
        let active = true;
        const timer = setTimeout(async () => {
            try {
                const cities = await searchCities(query.trim());
                if (active) {
                    setMatches(cities);
                    setStatus(cities.length ? "idle" : "none");
                }
            } catch { if (active) setStatus("error"); }
        }, 300);
        return () => { active = false; clearTimeout(timer); };
    }, [query]);

    const select = "max-w-full w-40 rounded-xl border border-slate-200 bg-white p-2 text-sm";
    return (
        <>
            <Panel title={t("Preferences", "ترجیحات")} description={t("Changes are applied immediately on this browser.", "تغییرات بلافاصله در این مرورگر اعمال می‌شوند.")}>
                <Row title={t("Theme", "ظاهر")}><ThemeSwitch /></Row>
                <Row title={t("Language", "زبان")} text={t("Settings and regional formatting", "تنظیمات و قالب‌های منطقه‌ای")}>
                    <select className={select} aria-label="Language" value={settings.language} onChange={e => change({ language: e.target.value === "fa" ? "fa" : "en" })}>
                        <option value="en">English</option><option value="fa">فارسی</option>
                    </select>
                </Row>
                <Row title={t("Units", "واحد اندازه‌گیری")}>
                    <select className={select} aria-label="Units" value={settings.units} onChange={e => change({ units: e.target.value === "metric" ? "metric" : "imperial" })}>
                        <option value="metric">°C · km/h · mm</option><option value="imperial">°F · mph · in</option>
                    </select>
                </Row>
                <Row title={t("Time format", "قالب ساعت")}>
                    <select className={select} aria-label="Time format" value={settings.clock} onChange={e => change({ clock: e.target.value === "12" ? "12" : "24" })}>
                        <option value="12">1:30 PM</option><option value="24">13:30</option>
                    </select>
                </Row>
                <Notice>{notice}</Notice>
            </Panel>
            <Panel title={t("Home city & map", "شهر پیش‌فرض و نقشه")} description={t("Dashboard and Maps start in ", "داشبورد و نقشه با این شهر باز می‌شوند: ") + settings.home.name + ", " + settings.home.country}>
                <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-3 focus-within:ring-2">
                    <Search size={17} className="text-blue-600" />
                    <input className="min-w-0 flex-1 text-sm focus-visible:outline-none" aria-label="Home city" value={query} placeholder={t("Find another city", "جست‌وجوی شهر")}
                        onChange={e => {
                            setQuery(e.target.value);
                            setMatches([]);
                            setStatus(e.target.value.trim().length >= 2 ? "searching" : "idle");
                        }} />
                </label>
                {status !== "idle" && <Notice>{status === "searching" ? t("Searching…", "در حال جست‌وجو…") : status === "none" ? t("No matches", "نتیجه‌ای نبود") : t("Try again", "دوباره تلاش کنید")}</Notice>}
                <div className="max-h-48 overflow-auto empty:hidden">
                    {matches.map(city => <button key={city.id} className="block w-full rounded-lg p-2 text-start text-sm hover:bg-blue-50"
                        onClick={() => { change({ home: city }); setQuery(""); setMatches([]); }}>
                        {city.name}, {city.country} · {city.latitude.toFixed(2)}, {city.longitude.toFixed(2)}
                    </button>)}
                </div>
                <Row title={t("Map reading", "شاخص نقشه")}>
                    <select aria-label="Map reading" className={select} value={settings.metric} onChange={e => change({ metric: e.target.value as Metric })}>
                        {Object.entries(metrics).map(([id, value], i) => <option key={id} value={id}>{t(value.title, ["دما", "رطوبت", "باد"][i])}</option>)}
                    </select>
                </Row>
                <Row title={t("Starting view", "نمای اولیه")}>
                    <select aria-label="Starting view" className={select} value={settings.zoom} onChange={e => change({ zoom: Number(e.target.value) })}>
                        <option value={5}>{t("Region", "منطقه")}</option><option value={9}>{t("City", "شهر")}</option><option value={13}>{t("District", "محله")}</option>
                    </select>
                </Row>
                <button className={secondary} onClick={() => change({ home: defaults.home, metric: defaults.metric, zoom: defaults.zoom })}>{t("Reset map defaults", "بازنشانی نقشه")}</button>
            </Panel>
        </>
    );
}
