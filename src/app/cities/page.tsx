"use client";
import { useCallback, useEffect, useState } from "react";
import type { City } from "@/types/types";
import { storageKey, useAccount } from "@/components/account/AccountProvider";
import { usePreferences } from "@/hooks/usePreferences";
import CitiesPage from "@/components/cities/CitiesPage";
import CitySearchModal from "@/components/cities/CitySearchModal";
import MainLayout from "@/components/layout/MainLayout";

export default function Page() {
    const historyKey = storageKey("recentCities", useAccount()?.id);
    const { history } = usePreferences();
    const [searchQuery, setSearchQuery] = useState("");
    const [submittedQuery, setSubmittedQuery] = useState<string | City>("");
    const [recentCities, setRecentCities] = useState<City[]>([]);

    useEffect(() => {
        const timer = setTimeout(() => {
            try {
                const saved = JSON.parse(localStorage.getItem(historyKey) ?? "[]");
                if (Array.isArray(saved)) setRecentCities(saved.slice(0, 5));
            } catch {
                // اگر تاریخچه قابل خواندن نباشد، لیست خالی می‌ماند.
            }
        }, 0);
        return () => clearTimeout(timer);
    }, [historyKey]);

    const handleViewed = useCallback((city: City) => {
        if (!history) return;
        // شهر تکراری را از جای قبلی حذف می‌کنیم و اول لیست می‌گذاریم.
        setRecentCities(previous => [
            city, ...previous.filter(item => item.id !== city.id)
        ].slice(0, 5));
    }, [history]);

    useEffect(() => {
        if (!history || !recentCities.length) return;
        try {
            localStorage.setItem(historyKey, JSON.stringify(recentCities));
        } catch {
            // در صورت محدودیت مرورگر، تاریخچه فقط در همین صفحه می‌ماند.
        }
    }, [recentCities, history, historyKey]);

    // فقط با Enter یا کلیک روی ذره‌بین جست‌وجو شروع می‌شود.
    function handleSearch() {
        setSubmittedQuery(searchQuery.trim());
    }

    return (
        <MainLayout
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            handleSearch={handleSearch}
        >
            <CitiesPage recentCities={history ? recentCities : []} onSelectCity={setSubmittedQuery} />

            {submittedQuery && (
                <CitySearchModal
                    query={submittedQuery}
                    onViewed={handleViewed}
                    onClose={() => setSubmittedQuery("")}
                />
            )}
        </MainLayout>
    );
}
