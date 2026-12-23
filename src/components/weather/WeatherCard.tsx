
import { useWeatherFormat } from "@/hooks/useWeatherFormat";
import type { WeatherCardProps } from "@/types/types";
import { useLocale } from "@/i18n/LocaleProvider";
import { CalendarDays, Sunrise, Sunset } from "lucide-react";

export default function WeatherCard({ daily, selectedDay }: WeatherCardProps) {
    const { text } = useLocale();
    // قبلا برای همون روز 
    // const MySunrise = daily?.sunrise?.[0]?.split("T")[1];
    // const MySunset = daily?.sunset?.[0]?.split("T")[1];

    // الان برای هر 7 روز
    const fmt = useWeatherFormat();
    const MySunrise = daily?.sunrise?.[selectedDay]?.split("T")[1];
    const MySunset = daily?.sunset?.[selectedDay]?.split("T")[1];

    return (
        <div className="sun-times-card h-full w-full min-w-0 max-w-full rounded-2xl border border-blue-100 bg-white p-3.5 shadow-sm sm:p-4">
            {/* Header */}
            <div className="mb-5 flex items-center gap-3 sm:mb-6">
                <CalendarDays size={22} className="shrink-0 text-blue-700" />
                <span className="text-base font-semibold text-blue-950">
                    {daily?.time?.[selectedDay] ?
                        new Date(daily.time[selectedDay] + "T12:00").toLocaleDateString(fmt.locale,
                            { weekday: "long" })
                        : text("Today", "امروز")}
                </span>
            </div>

            {/* Sunrise & Sunset */}
            <div className="flex flex-col gap-3">

                {/* Sunrise */}
                <div className="sun-times-tile flex h-[68px] items-center gap-2.5 rounded-2xl border border-blue-50 bg-white px-3 shadow-sm sm:gap-3 sm:px-3.5">

                    <div className="sun-times-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500 sm:h-12 sm:w-12">
                        <Sunrise size={26} />
                    </div>

                    <div className="flex min-w-0 flex-col gap-1">
                        <span className="text-sm text-blue-900">
                            {text("Sunrise", "طلوع آفتاب")}
                        </span>

                        <span className="text-base font-semibold text-blue-600 sm:text-lg">
                            {fmt.time(MySunrise)}
                        </span>
                    </div>

                </div>

                {/* Sunset */}
                <div className="sun-times-tile flex h-[76px] items-center gap-3 rounded-2xl border border-blue-50 bg-white px-3 shadow-sm sm:gap-4 sm:px-4">

                    <div className="sun-times-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500 sm:h-12 sm:w-12">
                        <Sunset size={26} />
                    </div>

                    <div className="flex min-w-0 flex-col gap-1">
                        <span className="text-sm text-blue-900">
                            {text("Sunset", "غروب آفتاب")}
                        </span>

                        <span className="text-base font-semibold text-blue-600 sm:text-lg">
                            {fmt.time(MySunset)}
                        </span>
                    </div>

                </div>

            </div>
        </div>
    );
}
