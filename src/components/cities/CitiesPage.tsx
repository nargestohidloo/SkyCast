"use client"
import { useCallback, useEffect, useState } from "react";
import CitiesBanner from "./CitiesBanner";
import CityCard from "./CityCard";
import CitiyList from "./CityList";
import RecentlyCities from "./RecentlyCities";
import SearchCities from "./SearchCities";
import WeatherTip from "./WeatherTip";
import AddCityModal from "./AddCityModal";
import { CityWeatherData } from "@/types/types";
export default function CitiesPage() {
    const [isOpen, setIsOpen] = useState(false)

    const [data, setData] = useState<CityWeatherData[]>(() => {
        // Lazy initialization - فقط یکبار اجرا می‌شود
        try {
            const savedCities = localStorage.getItem("cities");
            return savedCities ? JSON.parse(savedCities) : [];
        } catch (error) {
            console.error("Error loading cities:", error);
            return [];
        }
    });
    
    function handleAddCity(data: CityWeatherData) {
        setData(prev => [...prev, data]);
    }
    // ذخیره خودکار در localStorage
    useEffect(() => {
        localStorage.setItem("cities", JSON.stringify(data));
    }, [data]);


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
                        <CityCard />
                    </div>

                    <div>
                        <CitiyList data={data} />
                    </div>

                </div>

                <div className="w-[700px] h-full flex flex-col gap-2 lg:gap-5 max-lg:w-full ">

                    <div className="w-full h-70 max-lg:h-auto">
                        <SearchCities />
                    </div>

                    <div className=" max-lg:h-auto">
                        <RecentlyCities data={data} />
                    </div>

                </div>

            </div>

            <div className="h-28 lg:ml-2 max-lg:w-full mt-2 lg:mt-0">
                <WeatherTip />
            </div>
        </>
    );
}
