"use client";
import { useCallback, useEffect, useState } from "react";
import type { City } from "@/types/types";
import { storageKey, useAccount } from "@/components/account/AccountProvider";
import { usePreferences } from "@/hooks/usePreferences";
import CitiesPage from "@/components/cities/CitiesPage";
import CitySearchModal from "@/components/cities/CitySearchModal";
import MainLayout from "@/components/layout/MainLayout";
import { useLocale } from "@/i18n/LocaleProvider";

export default function Page() {
    const historyKey = storageKey("recentCities", useAccount()?.id);
    const { history } = usePreferences();
    const { t } = useLocale();
    const [submittedQuery, setSubmittedQuery] = useState<string | City>("");
    const [recentCities, setRecentCities] = useState<City[]>([]);

    useEffect(() => {
        const timer = setTimeout(() => {
            try {
                const saved = JSON.parse(localStorage.getItem(historyKey) ?? "[]");
                if (Array.isArray(saved)) setRecentCities(saved.slice(0, 5));
            } catch { /* تاریخچه در صورت خطا خالی می‌ماند. */ }
        }, 0);
        return () => clearTimeout(timer);
    }, [historyKey]);

    const handleViewed = useCallback((city: City) => {
        if (!history) return;
        setRecentCities(previous => [{ ...city, visitedAt: Date.now() }, ...previous.filter(item => item.id !== city.id)].slice(0, 5));
    }, [history]);

    useEffect(() => {
        if (!history || !recentCities.length) return;
        try { localStorage.setItem(historyKey, JSON.stringify(recentCities)); }
        catch { /* تاریخچه فقط در همین صفحه می‌ماند. */ }
    }, [recentCities, history, historyKey]);

    return (
        <MainLayout headerTitle={t("cities")} headerSubtitle={t("exploreCitiesDescription")} headerIcon="cities">
            <CitiesPage recentCities={history ? recentCities : []} onSelectCity={setSubmittedQuery} />
            {submittedQuery && <CitySearchModal query={submittedQuery} onViewed={handleViewed} onClose={() => setSubmittedQuery("")} />}
        </MainLayout>
    );
}
