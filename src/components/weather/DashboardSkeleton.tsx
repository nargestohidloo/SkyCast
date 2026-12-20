import { useLocale } from "@/i18n/LocaleProvider";

export default function DashboardSkeleton() {
    const { text } = useLocale();
    return (
        <div className="space-y-4 animate-pulse" role="status" aria-label={text("Loading dashboard", "در حال بارگذاری داشبورد")}>
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
                <section className="flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                        <div className="space-y-2">
                            <div className="h-5 w-36 rounded-md bg-[var(--plot-line)]" />
                            <div className="h-3 w-24 rounded-md bg-[var(--plot-line)] opacity-60" />
                        </div>
                        <div className="h-9 w-28 rounded-full bg-[var(--plot-line)]" />
                    </div>
                    <div className="flex items-center gap-5 py-8">
                        <div className="size-16 rounded-full bg-[var(--plot-line)] sm:size-20" />
                        <div className="space-y-4">
                            <div className="h-14 w-32 rounded-lg bg-[var(--plot-line)]" />
                            <div className="h-4 w-40 rounded-md bg-[var(--plot-line)] opacity-60" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-4">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="space-y-2">
                                <div className="h-8 w-8 rounded-full bg-[var(--plot-line)]" />
                                <div className="h-3 w-14 rounded bg-[var(--plot-line)]" />
                                <div className="h-4 w-16 rounded bg-[var(--plot-line)] opacity-70" />
                            </div>
                        ))}
                    </div>
                </section>

                <section className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
                    <div className="mb-6 flex items-center justify-between gap-3">
                        <div className="h-6 w-40 rounded-md bg-[var(--plot-line)]" />
                        <div className="h-9 w-28 rounded-full bg-[var(--plot-line)]" />
                    </div>
                    <div className="flex h-[250px] items-end gap-3 px-2 pb-5">
                        {[35, 55, 45, 80, 65, 90, 58, 72].map((height, i) => (
                            <div key={i} className="flex h-full flex-1 items-end">
                                <div className="w-full rounded-t-md bg-[var(--plot-line)]" style={{ height: `${height}%` }} />
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-[minmax(0,1fr)_320px_210px]">
                <section className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6 md:col-span-2 2xl:col-span-1">
                    <div className="mb-6 flex items-center justify-between">
                        <div className="space-y-2">
                            <div className="h-5 w-36 rounded bg-[var(--plot-line)]" />
                            <div className="h-3 w-28 rounded bg-[var(--plot-line)] opacity-60" />
                        </div>
                        <div className="h-9 w-20 rounded-full bg-[var(--plot-line)]" />
                    </div>
                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                        {Array.from({ length: 7 }).map((_, i) => (
                            <div key={i} className="flex min-h-32 flex-col items-center justify-between rounded-2xl bg-slate-50 p-3">
                                <div className="h-3 w-10 rounded bg-[var(--plot-line)]" />
                                <div className="size-9 rounded-full bg-[var(--plot-line)]" />
                                <div className="h-4 w-12 rounded bg-[var(--plot-line)]" />
                                <div className="h-3 w-10 rounded bg-[var(--plot-line)] opacity-60" />
                            </div>
                        ))}
                    </div>
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-5 h-5 w-32 rounded bg-[var(--plot-line)]" />
                    <div className="space-y-3">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="h-14 rounded-2xl bg-slate-50 p-3">
                                <div className="h-full w-3/4 rounded bg-[var(--plot-line)]" />
                            </div>
                        ))}
                    </div>
                </section>

                <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                    <div className="mb-6 h-5 w-20 rounded bg-[var(--plot-line)]" />
                    <div className="space-y-4">
                        {Array.from({ length: 2 }).map((_, i) => (
                            <div key={i} className="flex h-[76px] items-center gap-3 rounded-2xl bg-slate-50 p-3">
                                <div className="size-11 rounded-full bg-[var(--plot-line)]" />
                                <div className="space-y-2">
                                    <div className="h-3 w-16 rounded bg-[var(--plot-line)]" />
                                    <div className="h-5 w-20 rounded bg-[var(--plot-line)] opacity-70" />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,480px)_minmax(0,1fr)]">
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-6 h-5 w-36 rounded bg-[var(--plot-line)]" />
                    <div className="flex h-40 items-end justify-between gap-3">
                        {[40, 65, 50, 80, 55, 70, 45].map((height, i) => (
                            <div key={i} className="flex h-full flex-1 items-end">
                                <div className="w-full rounded-t-md bg-[var(--plot-line)]" style={{ height: `${height}%` }} />
                            </div>
                        ))}
                    </div>
                </section>

                <section className="min-h-[300px] rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="mb-5 h-6 w-44 rounded bg-[var(--plot-line)]" />
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {Array.from({ length: 2 }).map((_, i) => (
                            <div key={i} className="rounded-2xl bg-slate-50 p-4">
                                <div className="mb-5 h-4 w-24 rounded bg-[var(--plot-line)]" />
                                <div className="flex items-center gap-4">
                                    <div className="size-20 rounded-full bg-[var(--plot-line)]" />
                                    <div className="flex-1 space-y-3">
                                        <div className="h-5 w-20 rounded bg-[var(--plot-line)]" />
                                        <div className="h-3 w-full rounded bg-[var(--plot-line)] opacity-60" />
                                    </div>
                                </div>
                                <div className="mt-4 h-7 rounded-full bg-[var(--plot-line)] opacity-70" />
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
