"use client";
import { useLocale } from "@/i18n/LocaleProvider";
import type { WeatherQualityProps } from "@/types/types";
import { useWeatherFormat } from "@/hooks/useWeatherFormat";

import {
    Wind,
    Leaf,
    Sun,
    CheckCircle2,
    AlertTriangle,
} from "lucide-react"

export default function WeatherQuality({ airQuality, daily, selectedDay, Myaqi }: WeatherQualityProps) {
    const { text } = useLocale();
    const fmt = useWeatherFormat();
    const selectedDate = daily?.time[selectedDay];
    const hourly = Myaqi?.european_aqi.filter((value, i): value is number =>
        value !== null && Myaqi.time[i].startsWith(selectedDate ?? "missing")
    ) ?? [];
    const uv = selectedDay === 0 ? airQuality?.uv_index : daily?.uv_index_max[selectedDay];
    const aqi = selectedDay === 0 ? airQuality?.european_aqi : hourly.length ? Math.max(...hourly) : null;

    if (aqi == null || uv == null) {
        return (
            <div className="grid h-full min-h-36 place-items-center rounded-2xl bg-white p-5 text-sm text-slate-500">
                {airQuality ? text("No air quality forecast for this day.", "پیش‌بینی کیفیت هوا برای این روز موجود نیست.") : text("Loading air quality…", "در حال بارگذاری کیفیت هوا…")}
            </div>
        );
    }

    const aqiPercent = Math.min(Math.max(aqi, 0), 100);
    const uvPercent = Math.min(Math.max((uv / 11) * 100, 0), 100);



    const uvState =
        uv <= 2 ? text("Low", "کم") :
            uv <= 5 ? text("Moderate", "متوسط") :
                uv <= 7 ? text("High", "زیاد") :
                    uv <= 10 ? text("Very High", "خیلی زیاد") :
                        text("Extreme", "بسیار شدید");

    const aqiStatus =
        aqi <= 20 ? text("Good", "خوب") :
            aqi <= 40 ? text("Fair", "قابل قبول") :
                aqi <= 60 ? text("Moderate", "متوسط") :
                    aqi <= 80 ? text("Poor", "نامطلوب") :
                        aqi <= 100 ? text("Very Poor", "خیلی نامطلوب") :
                            text("Extremely Poor", "بسیار نامطلوب");

    const aqiDescription =
        aqi <= 20 ? text("Air quality is good.", "کیفیت هوا خوب است.") :
            aqi <= 40 ? text("Air quality is acceptable.", "کیفیت هوا قابل قبول است.") :
                aqi <= 60 ? text("Sensitive people should be cautious.", "افراد حساس بهتر است احتیاط کنند.") :
                    aqi <= 80 ? text("Health effects may occur.", "ممکن است اثرات نامطلوبی بر سلامتی داشته باشد.") :
                        aqi <= 100 ? text("Health alert: limit outdoor activity.", "هشدار سلامتی: فعالیت در فضای باز را محدود کنید.") :
                            text("Avoid outdoor activities if possible.", "در صورت امکان از فعالیت در فضای باز خودداری کنید.");

    const uvDescription =
        uv <= 2 ? text("No special sun protection needed.", "نیازی به محافظت ویژه در برابر آفتاب نیست.") :
            uv <= 5 ? text("Use sunscreen if outdoors.", "در فضای باز از ضدآفتاب استفاده کنید.") :
                uv <= 7 ? text("Protection is needed outdoors.", "در فضای باز به محافظت در برابر آفتاب نیاز دارید.") :
                    uv <= 10 ? text("Extra protection is essential.", "محافظت بیشتر ضروری است.") :
                        text("Avoid direct sunlight if possible.", "در صورت امکان از تابش مستقیم آفتاب دوری کنید.");

    const aqiColor =
        aqi <= 20 ? "text-green-600" :
            aqi <= 40 ? "text-lime-600" :
                aqi <= 60 ? "text-yellow-600" :
                    aqi <= 80 ? "text-orange-600" :
                        aqi <= 100 ? "text-red-600" :
                            "text-red-800";

    const uvColor =
        uv <= 2 ? "text-green-600" :
            uv <= 5 ? "text-yellow-600" :
                uv <= 7 ? "text-orange-500" :
                    uv <= 10 ? "text-red-600" :
                        "text-purple-700";

    const aqiGaugeColor =
        aqi <= 20 ? "#16a34a" :
            aqi <= 40 ? "#65a30d" :
                aqi <= 60 ? "#ca8a04" :
                    aqi <= 80 ? "#ea580c" :
                        aqi <= 100 ? "#dc2626" :
                            "#991b1b";

    const uvGaugeColor =
        uv <= 2 ? "#16a34a" :
            uv <= 5 ? "#ca8a04" :
                uv <= 7 ? "#ea580c" :
                    uv <= 10 ? "#dc2626" :
                        "#7e22ce";

    const aqiBadge =
        aqi <= 20 ? text("No health risk", "بدون خطر برای سلامتی") :
            aqi <= 40 ? text("Acceptable air quality", "کیفیت هوای قابل قبول") :
                aqi <= 60 ? text("Sensitive groups: Be cautious", "گروه‌های حساس احتیاط کنند") :
                    aqi <= 80 ? text("Limit outdoor activity", "فعالیت در فضای باز را محدود کنید") :
                        aqi <= 100 ? text("Health alert", "هشدار سلامتی") :
                            text("Avoid outdoor activity", "از فعالیت در فضای باز خودداری کنید");

    const aqiBadgeColor =
        aqi <= 20 ? "bg-green-100 text-green-700" :
            aqi <= 40 ? "bg-lime-100 text-lime-700" :
                aqi <= 60 ? "bg-yellow-100 text-yellow-700" :
                    aqi <= 80 ? "bg-orange-100 text-orange-700" :
                        aqi <= 100 ? "bg-red-100 text-red-700" :
                            "bg-red-200 text-red-800";

    const uvBadge =
        uv <= 2 ? text("No protection needed", "نیازی به محافظت نیست") :
            uv <= 5 ? text("SPF 30+ recommended", "استفاده از ضدآفتاب SPF 30+ توصیه می‌شود") :
                uv <= 7 ? text("Use SPF 30+ and seek shade", "از SPF ۳۰+ استفاده کنید و در سایه بمانید") :
                    uv <= 10 ? text("Avoid midday sun", "از آفتاب ظهر دوری کنید") :
                        text("Avoid sun exposure", "در معرض آفتاب قرار نگیرید");

    const uvBadgeColor =
        uv <= 2 ? "bg-green-100 text-green-700" :
            uv <= 5 ? "bg-yellow-100 text-yellow-700" :
                uv <= 7 ? "bg-orange-100 text-orange-700" :
                    uv <= 10 ? "bg-red-100 text-red-700" :
                        "bg-purple-100 text-purple-700";

    return (
        <div className="min-h-[300px] w-full min-w-0 overflow-hidden rounded-[10px] border border-slate-200/80 bg-white p-3 shadow-[0_8px_30px_rgba(30,64,175,0.06)] sm:p-4">

            {/* Header */}
            <div className="mb-3 flex items-center gap-2">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Wind size={20} />
                </div>

                <h2 className="text-sm font-bold text-slate-800 sm:text-base">
                    {text("Air Quality & UV Index", "کیفیت هوا و شاخص فرابنفش")}
                </h2>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                {/* Air Quality */}
                <div className="m-1 flex min-w-0 flex-col rounded-2xl border border-slate-100 bg-slate-50/50 p-2.5 sm:m-2">

                    <div className="mb-2 flex items-center gap-2">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                            <Leaf size={16} />
                        </div>

                        <span className="text-xs font-bold text-slate-800">
                            {text("Air Quality", "کیفیت هوا")}
                        </span>
                    </div>

                    <div className="flex min-w-0 items-center justify-center gap-2 sm:gap-3">

                        {/* Gauge */}
                        <div
                            className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full sm:h-[88px] sm:w-[88px]"
                            style={{
                                background: `conic-gradient(${aqiGaugeColor} 0% ${aqiPercent}%, var(--plot-line) ${aqiPercent}% 100%)`
                            }}
                        >
                            <div className="flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full bg-white sm:h-[72px] sm:w-[72px]">
                                <span className="text-2xl font-bold text-slate-800 sm:text-3xl">
                                    {fmt.number(aqi, 0)}
                                </span>

                                <span className="text-[10px] font-semibold text-slate-500">
                                    AQI
                                </span>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                            <span className={`text-base font-bold sm:text-lg ${aqiColor}`}>
                                {aqiStatus}
                            </span>

                            <p className="text-[11px] leading-5 text-slate-500 sm:text-xs">
                                {aqiDescription}
                            </p>
                        </div>
                    </div>

                    {/* AQI Badge */}
                    <div className={`mt-2 flex min-w-0 items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-center text-[9px] font-semibold sm:text-[10px] ${aqiBadgeColor}`}>
                        {aqi <= 40 ? (
                            <CheckCircle2 size={13} className="shrink-0" />
                        ) : (
                            <AlertTriangle size={13} className="shrink-0" />
                        )}

                        {aqiBadge}
                    </div>
                </div>

                {/* UV Index */}
                <div className="m-1 flex min-w-0 flex-col rounded-2xl border border-slate-100 bg-slate-50/50 p-2.5 sm:m-2">

                    <div className="mb-2 flex items-center gap-2">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-500">
                            <Sun size={17} />
                        </div>

                        <span className="text-xs font-bold text-slate-800">
                            {text("UV Index", "شاخص فرابنفش")}
                        </span>
                    </div>

                    <div className="flex min-w-0 items-center justify-center gap-2 sm:gap-3">

                        {/* Gauge */}
                        <div
                            className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full sm:h-[88px] sm:w-[88px]"
                            style={{
                                background: `conic-gradient(${uvGaugeColor} 0% ${uvPercent}%, var(--plot-line) ${uvPercent}% 100%)`
                            }}
                        >
                            <div className="flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full bg-white sm:h-[72px] sm:w-[72px]">
                                <span className="text-2xl font-bold text-slate-800 sm:text-3xl">
                                    {fmt.number(uv, 0)}
                                </span>

                                <span className="text-[10px] font-semibold text-slate-500">
                                    {uvState}
                                </span>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                            <span className={`text-base font-bold sm:text-lg ${uvColor}`}>
                                {uvState}
                            </span>

                            <p className="text-[11px] leading-5 text-slate-500 sm:text-xs">
                                {uvDescription}
                            </p>
                        </div>
                    </div>

                    {/* UV Badge */}
                    <div className={`mt-2 flex min-w-0 items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-center text-[9px] font-semibold sm:text-[10px] ${uvBadgeColor}`}>
                        {uv <= 2 ? (
                            <CheckCircle2 size={13} className="shrink-0" />
                        ) : (
                            <AlertTriangle size={13} className="shrink-0" />
                        )}

                        {uvBadge}
                    </div>
                </div>
            </div>
        </div>
    );
}
