"use client";
import { useState } from "react";
import CitiesPage from "@/components/cities/CitiesPage";
import CitySearchModal from "@/components/cities/CitySearchModal";
import MainLayout from "@/components/layout/MainLayout";

export default function Page() {
    const [searchQuery, setSearchQuery] = useState("");
    const [submittedQuery, setSubmittedQuery] = useState("");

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
            <CitiesPage />
            {submittedQuery && (
                <CitySearchModal
                    query={submittedQuery}
                    onClose={() => setSubmittedQuery("")}
                />
            )}
        </MainLayout>
    );
}
