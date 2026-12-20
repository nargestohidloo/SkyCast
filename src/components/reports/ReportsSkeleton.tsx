"use client";

import { useLocale } from "@/i18n/LocaleProvider";

export default function ReportsSkeleton() {
    const { t } = useLocale();
    return (
        <div className="space-y-4 animate-pulse" aria-label={t("loadingReports")} role="status">
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-3">
                    <div className="h-7 w-48 rounded-lg bg-[var(--plot-line)]" />
                    <div className="h-4 w-36 rounded-md bg-[var(--plot-line)] opacity-70" />
                </div>
                <div className="h-11 w-32 rounded-xl bg-[var(--plot-line)]" />
            </div>

            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="rounded-2xl bg-white p-4 shadow-sm sm:p-5">
                        <div className="flex items-center gap-2">
                            <div className="size-[18px] rounded-md bg-[var(--plot-line)]" />
                            <div className="h-4 w-20 rounded-md bg-[var(--plot-line)]" />
                        </div>
                        <div className="mt-4 h-9 w-28 rounded-lg bg-[var(--plot-line)]" />
                        <div className="mt-2 h-3 w-24 rounded-md bg-[var(--plot-line)] opacity-70" />
                    </div>
                ))}
            </div>

            <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
                <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="h-6 w-36 rounded-md bg-[var(--plot-line)]" />
                    <div className="h-9 w-40 rounded-xl bg-[var(--plot-line)]" />
                </div>
                <div className="flex h-64 items-end gap-4 px-4 pb-5">
                    {[45, 70, 52, 85, 62, 76, 48].map((height, index) => (
                        <div key={index} className="flex flex-1 items-end gap-1">
                            <div className="w-full rounded-t-md bg-[var(--plot-line)]" style={{ height: `${height}%` }} />
                            <div className="w-full rounded-t-md bg-[var(--plot-line)] opacity-60" style={{ height: `${height * 0.65}%` }} />
                        </div>
                    ))}
                </div>
            </section>

            <section className="overflow-hidden rounded-2xl bg-white p-4 shadow-sm">
                <div className="mb-5 h-6 w-36 rounded-md bg-[var(--plot-line)]" />
                <div className="space-y-4">
                    {Array.from({ length: 7 }).map((_, index) => (
                        <div key={index} className="flex items-center gap-4 border-b border-slate-100 pb-3 last:border-0">
                            {Array.from({ length: 7 }).map((_, cell) => (
                                <div key={cell} className={`h-4 flex-1 rounded-md bg-[var(--plot-line)] ${cell === 0 ? "max-w-20" : ""}`} />
                            ))}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
