"use client"
import { useEffect, useState } from "react";
import CitiesBanner from "./CitiesBanner";
import CityCard from "./CityCard";
import CitiyList from "./CityList";
import RecentlyCities from "./RecentlyCities";
import SearchCities from "./SearchCities";
import WeatherTip from "./WeatherTip";
import AddCityModal from "./AddCityModal";
import { City, CityWeatherData } from "@/types/types";
import { searchCities } from "@/services/weather";
import { getWeather } from "@/services/weather";
export default function CitiesPage() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState<CityWeatherData[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [data2, SetData2] = useState<CityWeatherData[]>([]);
    const [data3, SetData3] = useState<City[]>([]);
    function handleAddCity(data: CityWeatherData) {
        setData(prev => [...prev, data]);
    }

    function handleAddCity2(data: CityWeatherData) {
        SetData2(prev => [...prev, data]);
    }



    function handleAddCity3(data: string) {
        searchCities(data).then((city) => {
            console.log(city);
            const myCity = city[0];

            if (!myCity) return;


            getWeather(myCity.latitude, myCity.longitude).then((weatherData) => {

                const newCityData = {
                    ...weatherData,
                    city: myCity
                };

                SetData2(prev => [...prev, newCityData]);

            });
        });
    }


    function onRemoveCity(cityId: number) {
        const savedCities = localStorage.getItem("cities2");
        const cities = JSON.parse(savedCities!);
        const updatedCities = cities.filter((val: CityWeatherData) => val.city.id !== cityId);

        localStorage.setItem("cities2", JSON.stringify(updatedCities));
        SetData2(updatedCities);
    }
    // خواندن شهرهای ذخیره‌شده
    // دو تا useEffect داریم: یکی برای خواندن و یکی برای ذخیره کردن.
    useEffect(() => {
        setTimeout(() => {
            try {
                const savedCities = localStorage.getItem("cities");
                const savedCities2 = localStorage.getItem("cities2");
                if (savedCities) {
                    setData(JSON.parse(savedCities));
                }
                if (savedCities2) {
                    SetData2(JSON.parse(savedCities2));
                }
            } catch (error) {
                // این برای قطعی اینترنته
                console.error("Error loading cities:", error);
            } finally {
                setIsLoaded(true);
            }
        }, 0);

    }, []);

    // ذخیره شهر ها
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("cities", JSON.stringify(data));
            // بار اول حتما باید مقدار isLoaded رو true کنیم تا این کد اجرا نشه وگرنه مقدار اولیه خالی رو ذخیره میکنه و داده های قبلی پاک میشه
            // بار اول حتما باید فیوریت کنه که دستور اجرا بشه
            localStorage.setItem("cities2", JSON.stringify(data2));
        }
    }, [data, data2, isLoaded]);


    return (
        <>
            <div className="relative w-full *:text-black flex min-w-0 space-y-4 max-lg:flex-col max-lg:gap-4 max-lg:space-y-0">

                <div className="h-full w-full m-2 flex flex-col gap-2 max-lg:m-0 max-lg:w-full">

                    <div className="w-full h-[100px]">
                        <CitiesBanner
                            onAddCity={setIsOpen}
                        />
                    </div>
                    {isOpen && (
                        <>
                            {/* فیکسد باعث میشه از اندازه اصلی خارج بشه و نسبت به انداره مرورگر جا بگیره */}
                            <div className="fixed inset-0 z-998  bg-black/40"></div>
                            <div className="w-[400px] fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-999 ">
                                <AddCityModal onAddCity={setIsOpen} handleAddCity={handleAddCity} />
                            </div>
                        </>
                    )}

                    <div>
                        <CityCard data={data2} onRemoveCity={onRemoveCity} />
                    </div>

                    <div>
                        <CitiyList data={data} handleAddCity2={handleAddCity2} />
                    </div>

                </div>

                <div className="w-[700px] h-full flex flex-col gap-2  lg:gap-2 max-lg:w-full ">

                    <div className="w-full h-70 max-lg:h-auto">
                        <SearchCities handleAddCity3={handleAddCity3} />
                    </div>

                    <div className=" max-lg:h-auto">
                        <RecentlyCities data={data} />
                    </div>
                    <div className="h-28 mt-0  ">
                        <WeatherTip data={data} />
                    </div>
                </div>

            </div>

        </>
    );
}
