"use client";

import { useState } from "react";
import { RefreshCw, CloudSun } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import {
  CurrentWeather,
  Forecast,
  Location,
  PrecipitationLevels,
  TempertureTrends,
  WeatherCard,
  WeatherQuality,
} from "@/components/weather";
import DashboardSkeleton from "@/components/weather/DashboardSkeleton";
import { useWeather } from "@/hooks/useWeather";
import { useLocale } from "@/i18n/LocaleProvider";

export default function Page() {
  const { text, locale } = useLocale();
  const {
    loading,
    error,
    retry,
    airLoading,
    weather,
    daily,
    cityName,
    isCityModalOpen,
    setIsCityModalOpen,
    searchQuery,
    setSearchQuery,
    handleSearch,
    WeatherIcon,
    DailyIcon,
    handleSelectCity,
    hourly,
    airQuality,
    timezone,
    aqi,
  } = useWeather();

  const [selectedDay, setSelectedDay] = useState(0);
  const SelectedWeatherIcon =
    selectedDay === 0 ? WeatherIcon : DailyIcon?.[selectedDay];

  const dateLabel = new Intl.DateTimeFormat(
    locale === "fa" ? "fa-IR" : "en-US",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: timezone ?? "UTC",
    },
  ).format(new Date());

  return (
    <MainLayout
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      handleSearch={handleSearch}
    >
      <div className="w-full min-w-0 space-y-5">
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-white/80 bg-white/75 px-4 py-4 shadow-sm backdrop-blur-sm sm:flex-row sm:items-center sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <CloudSun size={24} strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
                SKYCAST
              </p>
              <h1 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                {text("Your weather overview", "نمای کلی آب‌وهوای تو")}
              </h1>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                {cityName
                  ? `${cityName} · ${dateLabel}`
                  : dateLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={retry}
            disabled={loading}
            aria-label={text("Refresh weather", "به‌روزرسانی آب‌وهوا")}
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60 sm:self-center"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            {loading
              ? text("Updating…", "در حال به‌روزرسانی…")
              : text("Refresh weather", "به‌روزرسانی")}
          </button>
        </section>

        {error && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={retry}
              className="shrink-0 font-semibold text-blue-700 underline-offset-4 hover:underline"
            >
              {text("Try again", "تلاش دوباره")}
            </button>
          </div>
        )}

        {loading && weather && (
          <p
            role="status"
            className="text-xs font-medium text-blue-600"
            aria-live="polite"
          >
            {text(
              "Updating the latest forecast. Your current data is still available.",
              "در حال دریافت آخرین پیش‌بینی؛ اطلاعات فعلی همچنان نمایش داده می‌شن.",
            )}
          </p>
        )}

        {loading && !weather ? (
          <DashboardSkeleton />
        ) : weather && daily ? (
          <div
            className="w-full min-w-0 space-y-4"
            aria-busy={loading}
          >
            <div className="grid w-full min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
              <div className="h-full min-w-0">
                <CurrentWeather
                  weather={weather}
                  daily={daily}
                  cityName={cityName}
                  isCityModalOpen={isCityModalOpen}
                  setIsCityModalOpen={setIsCityModalOpen}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  handleSearch={handleSearch}
                  WeatherIcon={SelectedWeatherIcon}
                  selectedDay={selectedDay}
                  hourly={hourly}
                  timezone={timezone}
                />
              </div>

              <div className="h-full min-w-0">
                <TempertureTrends hourly={hourly} daily={daily} />
              </div>
            </div>

            <div className="grid w-full min-w-0 grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-[minmax(0,1fr)_320px_210px]">
              <div className="h-full min-w-0 md:col-span-2 2xl:col-span-1">
                <Forecast
                  daily={daily}
                  DailyIcon={DailyIcon}
                  selectedDay={selectedDay}
                  setSelectedDay={setSelectedDay}
                />
              </div>

              <div className="h-full min-w-0">
                <Location onSelectCity={handleSelectCity} />
              </div>

              <div className="h-full min-w-0">
                <WeatherCard daily={daily} selectedDay={selectedDay} />
              </div>
            </div>

            <div className="grid w-full min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,480px)_minmax(0,1fr)]">
              <div className="h-full min-w-0">
                <PrecipitationLevels daily={daily} />
              </div>

              <div className="h-full min-w-0">
                {!airQuality && !airLoading ? (
                  <div className="grid h-full min-h-36 place-items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-5 text-center text-sm text-slate-500">
                    <p>
                      {text(
                        "Air quality data is currently unavailable.",
                        "اطلاعات کیفیت هوا فعلاً در دسترس نیست.",
                      )}
                    </p>
                    <button
                      type="button"
                      className="font-semibold text-blue-600 hover:text-blue-700"
                      onClick={retry}
                    >
                      {text("Try again", "تلاش دوباره")}
                    </button>
                  </div>
                ) : (
                  <WeatherQuality
                    daily={daily}
                    airQuality={airQuality}
                    selectedDay={selectedDay}
                    Myaqi={aqi}
                  />
                )}
              </div>
            </div>
          </div>
        ) : !loading ? (
          <div className="grid min-h-64 place-items-center rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <div>
              <CloudSun className="mx-auto mb-3 text-blue-500" size={36} />
              <p className="font-semibold text-slate-800">
                {text("Weather data could not be loaded.", "اطلاعات آب‌وهوا بارگذاری نشد.")}
              </p>
              <button
                type="button"
                onClick={retry}
                className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                {text("Try again", "تلاش دوباره")}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </MainLayout>
  );
}
