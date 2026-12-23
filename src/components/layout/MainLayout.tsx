import type { MainLayoutProps } from "@/types/types";
import Header from "./Header";
import SideBar from "./SideBar";

export default function MainLayout({
    children,
    searchQuery,
    setSearchQuery,
    handleSearch,
    onOpenCitySearch,
    headerTitle,
    headerSubtitle,
    headerMeta,
    headerIcon,
}: MainLayoutProps) {
    return (
        <div className="min-h-screen bg-[var(--canvas)] p-2 sm:p-3">
            <aside className="fixed bottom-2 left-2 right-2 z-50 h-[68px] rounded-2xl bg-white p-2 shadow-lg lg:bottom-3.5 lg:left-3.5 lg:right-auto rtl:lg:left-auto rtl:lg:right-3.5 lg:top-3.5 lg:h-auto lg:w-[244px] lg:rounded-[20px] lg:p-1.5 lg:shadow-none">
                <SideBar />
            </aside>
            <div className="flex min-w-0 flex-col gap-3 pb-[84px] ltr:lg:ml-[258px] rtl:lg:mr-[258px] lg:pb-0">
                <Header
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    handleSearch={handleSearch}
                    onOpenCitySearch={onOpenCitySearch}
                    headerTitle={headerTitle}
                    headerSubtitle={headerSubtitle}
                    headerMeta={headerMeta}
                    headerIcon={headerIcon}
                />
                <main className="min-w-0 flex-1">{children}</main>
            </div>
        </div>
    );
}
