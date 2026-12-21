import { usePreferences } from "./usePreferences";
import { useLocale } from "@/i18n/LocaleProvider";

// Keep API and cached values metric. Convert only for display.
export function useWeatherFormat() {
    const { units, clock } = usePreferences();
    const { locale: activeLocale } = useLocale();
    const imperial = units === "imperial";
    const degree = imperial ? "°F" : "°C";
    const depth = imperial ? "in" : "mm";
    const locale = activeLocale === "fa" ? "fa-IR" : "en-US";
    const number = (value: number, maximumFractionDigits = 1) =>
        new Intl.NumberFormat(locale, { maximumFractionDigits }).format(value);
    const temp = (value: number) => imperial ? Number((value * 1.8 + 32).toFixed(1)) : value;
    const wind = (value: number) => imperial ? number(value / 1.609344) + " mph" : number(value) + " km/h";
    const rain = (value: number) => imperial ? Number((value / 25.4).toFixed(2)) : value;
    function time(value?: string) {
        if (!value) return "—";
        const hhmm = value.includes("T") ? value.split("T")[1] : value;
        const [hour, minute] = hhmm.split(":").map(Number);
        return new Date(Date.UTC(2000, 0, 1, hour, minute)).toLocaleTimeString(locale, {
            hour: "2-digit", minute: "2-digit", timeZone: "UTC", hour12: clock === "12",
        });
    }
    return { degree, depth, locale, number, temp, wind, rain, time, clock };
}
