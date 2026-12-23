import { Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "@/i18n/LocaleProvider";
import { useEffect, useState } from "react";
import ThemeSwitch from "@/components/layout/ThemeSwitch";
import { defaults, metrics, type Metric } from "@/hooks/usePreferences";
import { searchCities } from "@/services/weather";
import type { City } from "@/types/types";
import { Notice, Panel, Row, secondary, useSettings } from "./Shared";
import { useWeatherFormat } from "@/hooks/useWeatherFormat";

export default function PreferencesPanel({ initialQuery = "" }: { initialQuery?: string }) {
    const { settings, t, change, notice } = useSettings();
    const { locale } = useLocale();
    const pathname = usePathname();
    const router = useRouter();
    const fmt = useWeatherFormat();
    const [query, setQuery] = useState(initialQuery);
    const [matches, setMatches] = useState<City[]>([]);
    const [status, setStatus] = useState<"searching" | "none" | "error" | "idle">(initialQuery ? "searching" : "idle");
    const homeCityName = locale === "fa" && settings.home.name === "Tehran" ? "تهران" : settings.home.name;
    const homeCountryName = locale === "fa" && settings.home.country === "Iran" ? "ایران" : settings.home.country;

    useEffect(() => {
        if (query.trim().length < 2) return;
        let active = true;
        const timer = setTimeout(async () => {
            try {
                const cities = await searchCities(query.trim(), locale);
                if (active) {
                    setMatches(cities);
                    setStatus(cities.length ? "idle" : "none");
                }
            } catch { if (active) setStatus("error"); }
        }, 300);
        return () => { active = false; clearTimeout(timer); };
    }, [query, locale]);

    const select = "w-full max-w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none transition hover:border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-[#344963] dark:bg-[#0d1b2d] dark:text-slate-100 dark:hover:border-[#526985] dark:focus:border-blue-400";
    return (
        <>
            <Panel title={t("General preferences", "تنظیمات عمومی")} description={t("Changes are applied immediately on this browser.", "تغییرات بلافاصله در این مرورگر اعمال می‌شوند.")}>
                <Row title={t("Theme", "ظاهر")} text={t("Choose how SkyCast looks.", "حالت ظاهری اسکای‌کست را انتخاب کن.")}><ThemeSwitch /></Row>
                <Row title={t("Language", "زبان")} text={t("Set the language used across the app.", "زبان نمایش بخش‌های مختلف برنامه را انتخاب کن.")}>
                    <select
                        className={select}
                        aria-label={t("Language", "زبان")}
                        value={locale}
                        onChange={e => {
                            const nextLocale = e.target.value === "fa" ? "fa" : "en";
                            if (nextLocale === locale) return;
                            const nextPath = pathname.replace(/^\/(en|fa)(?=\/|$)/, `/${nextLocale}`);
                            router.push(`${nextPath || `/${nextLocale}`}${window.location.search}`);
                        }}
                    >
                        <option value="en">English</option>
                        <option value="fa">فارسی</option>
                    </select>
                </Row>
                <Row title={t("Units", "واحد اندازه‌گیری")} text={t("Choose how weather measurements are displayed.", "واحد نمایش دما، سرعت باد و بارش را انتخاب کن.")}>
                    <select className={select} aria-label={t("Units", "واحد اندازه‌گیری")} value={settings.units} onChange={e => change({ units: e.target.value === "metric" ? "metric" : "imperial" })}>
                        <option value="metric">°C · km/h · mm</option><option value="imperial">°F · mph · in</option>
                    </select>
                </Row>
                <Row title={t("Time format", "قالب ساعت")} text={t("Choose between 12-hour and 24-hour time.", "نحوه نمایش ساعت را بین حالت ۱۲ و ۲۴ ساعته انتخاب کن.")}>
                    <select className={select} aria-label={t("Time format", "قالب ساعت")} value={settings.clock} onChange={e => change({ clock: e.target.value === "12" ? "12" : "24" })}>
                        <option value="12">{t("1:30 PM", "۱:۳۰ ب.ظ")}</option><option value="24">{t("13:30", "۱۳:۳۰")}</option>
                    </select>
                </Row>
                <Notice>{notice}</Notice>
            </Panel>
            <Panel title={t("Home city & map", "شهر پیش‌فرض و نقشه")} description={t("Dashboard and Maps start in ", "داشبورد و نقشه با این شهر باز می‌شوند: ") + homeCityName + ", " + homeCountryName}>
                <label className="flex min-w-0 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-500/10 dark:border-[#344963] dark:bg-[#0b1729] dark:hover:border-[#496486] dark:focus-within:border-blue-400 dark:focus-within:ring-blue-400/15">
                    <Search size={17} className="text-blue-600" />
                    <input className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 caret-blue-600 selection:bg-blue-200 selection:text-slate-950 placeholder:text-slate-400 focus-visible:outline-none dark:text-[#e6efff] dark:caret-blue-300 dark:selection:bg-blue-500/35 dark:selection:text-white dark:placeholder:text-[#8296b2] dark:[color-scheme:dark]" aria-label={t("Home city", "شهر پیش‌فرض")} value={query} placeholder={t("Find another city", "جست‌وجوی شهر")}
                        onChange={e => {
                            setQuery(e.target.value);
                            setMatches([]);
                            setStatus(e.target.value.trim().length >= 2 ? "searching" : "idle");
                        }} />
                </label>
                {status !== "idle" && <Notice>{status === "searching" ? t("Searching…", "در حال جست‌وجو…") : status === "none" ? t("No matches", "نتیجه‌ای نبود") : t("Try again", "دوباره تلاش کنید")}</Notice>}
                <div className="max-h-48 overflow-auto rounded-xl border border-transparent empty:hidden dark:border-[#2b405b] dark:bg-[#101f34] dark:p-1">
                    {matches.map(city => <button key={city.id} className="block w-full rounded-lg px-3 py-2.5 text-start text-sm text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-950 focus-visible:bg-blue-50 focus-visible:text-blue-950 focus-visible:outline-none active:bg-blue-100 dark:text-slate-300 dark:hover:bg-[#203b5b] dark:hover:text-white dark:focus-visible:bg-[#29496d] dark:focus-visible:text-white dark:focus-visible:ring-1 dark:focus-visible:ring-blue-400/50 dark:active:bg-[#29496d]"
                        onClick={() => { change({ home: city }); setQuery(""); setMatches([]); }}>
                        {city.name}, {city.country} · {fmt.number(city.latitude, 2)}, {fmt.number(city.longitude, 2)}
                    </button>)}
                </div>
                <Row title={t("Map reading", "شاخص نقشه")} text={t("Choose which weather layer appears on the map.", "مشخص کن روی نقشه کدام شاخص آب‌وهوا نمایش داده شود.")}>
                    <select aria-label={t("Map reading", "شاخص نقشه")} className={select} value={settings.metric} onChange={e => change({ metric: e.target.value as Metric })}>
                        {Object.entries(metrics).map(([id, value], i) => <option key={id} value={id}>{t(value.title, ["دما", "رطوبت", "باد"][i])}</option>)}
                    </select>
                </Row>
                <Row title={t("Starting view", "نمای اولیه")} text={t("Set how closely the map is zoomed when it opens.", "میزان بزرگ‌نمایی نقشه هنگام باز شدن را انتخاب کن.")}>
                    <select aria-label={t("Starting view", "نمای اولیه")} className={select} value={settings.zoom} onChange={e => change({ zoom: Number(e.target.value) })}>
                        <option value={5}>{t("Region", "منطقه")}</option><option value={9}>{t("City", "شهر")}</option><option value={13}>{t("District", "محله")}</option>
                    </select>
                </Row>
                <button className={secondary} onClick={() => change({ home: defaults.home, metric: defaults.metric, zoom: defaults.zoom })}>{t("Reset map defaults", "بازنشانی نقشه")}</button>
            </Panel>
        </>
    );
}
