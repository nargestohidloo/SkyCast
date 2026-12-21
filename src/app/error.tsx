"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";

const subscribeToLocale = () => () => {};
const getLocaleSnapshot = (): "en" | "fa" =>
    document.documentElement.lang === "fa" ? "fa" : "en";
const getServerLocaleSnapshot = (): "en" => "en";

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const locale = useSyncExternalStore(
        subscribeToLocale,
        getLocaleSnapshot,
        getServerLocaleSnapshot,
    );
    const fa = locale === "fa";
    useEffect(() => {
        console.error("SkyCast route error:", error);
    }, [error]);

    return (
        <main lang={locale} dir={fa ? "rtl" : "ltr"} className="flex min-h-dvh items-center justify-center bg-[#eaf2ff] px-5 py-12 text-[#152c4b]">
            <section className="w-full max-w-md rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-xl shadow-blue-950/5">
                <p className="text-xs font-semibold tracking-[0.25em] text-blue-500">SKYCAST</p>
                <h1 className="mt-4 text-2xl font-semibold">{fa ? "مشکلی پیش اومد" : "Something went wrong"}</h1>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                    {fa ? "این بخش از SkyCast بارگذاری نشد. دوباره تلاش کن." : "We couldn’t load this part of SkyCast. Please try again."}
                </p>
                {error.digest && <p className="mt-3 text-xs text-slate-400">{fa ? "شناسه خطا" : "Error reference"}: {error.digest}</p>}
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <button onClick={() => reset()} className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700">
                        {fa ? "تلاش دوباره" : "Try again"}
                    </button>
                    <Link href={`/${locale}`} className="rounded-xl bg-slate-100 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-200">
                        {fa ? "بازگشت به خانه" : "Back to home"}
                    </Link>
                </div>
            </section>
        </main>
    );
}
