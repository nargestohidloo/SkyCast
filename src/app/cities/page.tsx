"use client"

import CitiesPage from "@/components/cities/CitiesPage";
import MainLayout from "@/components/layout/MainLayout";
import { useWeather } from "@/hooks/useWeather";

export default function Page() {

    const {
        searchQuery,
        setSearchQuery,
        handleSearch,
    } = useWeather();


    return (
        <div>
            <MainLayout
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                handleSearch={handleSearch}
            >
                <CitiesPage 
                
                />
            </MainLayout>

        </div>
    )
}