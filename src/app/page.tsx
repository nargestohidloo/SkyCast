"use client";
// وارد کردن کامپوننت‌های موردنیاز صفحه
import MainLayout from "@/components/layout/MainLayout";
// کامپوننت ها 
import {
  CurrentWeather,
  Forecast,
  Location,
  PrecipitationLevels,
  TempertureTrends,
  WeatherCard,
  WeatherQuality,
} from "@/components/weather";

// وارد کردن هوک مدیریت اطلاعات آب‌وهوا
import { useWeather } from "@/hooks/useWeather";
import { useState } from "react";
import DashboardSkeleton from "@/components/weather/DashboardSkeleton";
import { useLocale } from "@/i18n/LocaleProvider";

export default function Page() {
  const { text } = useLocale();
  // اجرای هوک و دریافت اطلاعات و توابع موردنیاز

  // روش دریافت اطلاعات از ابجکت 
  const {
    loading, error, retry, airLoading,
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
    aqi
  } = useWeather();

  const [selectedDay, setSelectedDay] = useState(0);
  const SelectedWeatherIcon = selectedDay === 0
    ? WeatherIcon
    : DailyIcon?.[selectedDay];

  return (
    // ساختار اصلی صفحه و Layout
    <MainLayout
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      handleSearch={handleSearch}
    >
      {error && (
        <div role="alert" className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-4 text-sm">
          {error}
          <button onClick={retry} className="font-medium text-blue-600">{text("Reload weather", "بارگذاری مجدد")}</button>
        </div>
      )}
      {loading && weather && <p role="status" className="mb-3 text-sm">{text("Updating weather…", "در حال به‌روزرسانی آب‌وهوا…")}</p>}
      {loading && !weather ? <DashboardSkeleton /> : weather && <div className="w-full min-w-0 space-y-4">

        {/* ردیف اول: وضعیت فعلی آب‌وهوا */}
        <div className="grid w-full min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">

          {/* کامپوننت وضعیت فعلی */}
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

          {/* نمودار تغییرات دما */}
          <div className="h-full min-w-0">
            <TempertureTrends
              hourly={hourly}
              daily={daily}
            />
          </div>
        </div>

        {/* ردیف دوم: پیش‌بینی و شهرها */}
        <div className="grid w-full min-w-0 grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-[minmax(0,1fr)_320px_210px]">
          {/* پیش‌بینی هفتگی */}
          <div className="h-full min-w-0 md:col-span-2 2xl:col-span-1">
            <Forecast
              daily={daily}
              DailyIcon={DailyIcon}
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
            />
          </div>

          {/* شهرهای محبوب */}
          <div className="h-full min-w-0">
            <Location
              onSelectCity={handleSelectCity}
            />
          </div>

          {/* اطلاعات طلوع و غروب */}
          <div className="h-full min-w-0">
            <WeatherCard
              daily={daily}
              selectedDay={selectedDay}
            />
          </div>
        </div>

        {/* ردیف سوم: بارش و کیفیت هوا */}
        <div className="grid w-full min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,480px)_minmax(0,1fr)]">

          {/* میزان بارش */}
          <div className="h-full min-w-0">
            <PrecipitationLevels
              daily={daily}
            />
          </div>

          {/* کیفیت هوا */}
          <div className="h-full min-w-0">
            {!airQuality && !airLoading ? (
              <div className="grid h-full min-h-32 place-items-center rounded-2xl bg-white p-5 text-sm">{text("Air quality unavailable.", "اطلاعات کیفیت هوا در دسترس نیست.")} <button className="text-blue-600" onClick={retry}>{text("Retry", "تلاش دوباره")}</button></div>
            ) : <WeatherQuality
              daily={daily}
              airQuality={airQuality}
              selectedDay={selectedDay}
              Myaqi={aqi}
            />}
          </div>
        </div>
      </div>}
    </MainLayout>
  );
}
