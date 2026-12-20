import type { Locale } from "./routing";

const messages = {
    en: {
        home: "Home",
        maps: "Maps",
        cities: "Cities",
        reports: "Reports",
        settings: "Settings",
        tagline: "Weather for a better day",
        search: "Search",
        searchCity: "Search city...",
        createAccount: "Create account",
        profileSettings: "Profile settings",
        signInOrCreate: "Create account or sign in",
        language: "Language",
        english: "English",
        persian: "فارسی",
        betterDays: "Better days",
        startWith: "start with",
        betterWeather: "better weather",
        wind: "Wind",
        humidity: "Humidity",
        sunrise: "Sunrise",
        sunset: "Sunset",
        preparingForecast: "Preparing your forecast",
        fetchingWeather: "Fetching live weather data...",
        changeCity: "Change city",
        localTime: "local",
        feelsLike: "Feels like",
        high: "H",
        low: "L",
        sevenDayForecast: "7-Day Forecast",
        dailyWeatherOverview: "Daily weather overview",
    },
    fa: {
        home: "خانه",
        maps: "نقشه",
        cities: "شهرها",
        reports: "گزارش‌ها",
        settings: "تنظیمات",
        tagline: "آب‌وهوا برای روزی بهتر",
        search: "جست‌وجو",
        searchCity: "جست‌وجوی شهر...",
        createAccount: "ساخت حساب کاربری",
        profileSettings: "تنظیمات پروفایل",
        signInOrCreate: "ورود یا ساخت حساب",
        language: "زبان",
        english: "English",
        persian: "فارسی",
        betterDays: "روزهای بهتر",
        startWith: "با",
        betterWeather: "آب‌وهوای بهتر شروع می‌شن",
        wind: "باد",
        humidity: "رطوبت",
        sunrise: "طلوع آفتاب",
        sunset: "غروب آفتاب",
        preparingForecast: "در حال آماده‌سازی پیش‌بینی هوا",
        fetchingWeather: "در حال دریافت اطلاعات زنده آب‌وهوا...",
        changeCity: "تغییر شهر",
        localTime: "به وقت محلی",
        feelsLike: "دمای حسی",
        high: "بیشینه",
        low: "کمینه",
        sevenDayForecast: "پیش‌بینی ۷ روز آینده",
        dailyWeatherOverview: "نمای کلی آب‌وهوای روزانه",
    },
} as const;

export type MessageKey = keyof typeof messages.en;

export function getMessages(locale: Locale) {
    return messages[locale];
}

export function translate(locale: Locale, key: MessageKey): string {
    return messages[locale][key];
}
