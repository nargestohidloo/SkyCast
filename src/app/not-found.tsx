import Link from "next/link";
import { headers } from "next/headers";

export default async function NotFound() {
    const requestHeaders = await headers();
    const locale = requestHeaders.get("x-skycast-locale") === "fa" ? "fa" : "en";
    const fa = locale === "fa";
    const number = new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(404);
    return (
        <main lang={locale} dir={fa ? "rtl" : "ltr"} className="flex min-h-dvh items-center justify-center bg-[#eaf2ff] px-5 py-12 text-[#152c4b]">
            <section className="w-full max-w-md rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-xl shadow-blue-950/5">
                <p className="text-5xl font-semibold tracking-tight text-blue-600">{number}</p>
                <h1 className="mt-4 text-2xl font-semibold">{fa ? "صفحه پیدا نشد" : "Page not found"}</h1>
                <p className="mt-3 text-sm text-slate-500">{fa ? "صفحه‌ای که دنبالش هستی وجود نداره یا ممکنه جابه‌جا شده باشه." : "The page you’re looking for doesn’t exist or may have moved."}</p>
                <Link href={`/${locale}`} className="mt-7 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700">{fa ? "بازگشت به SkyCast" : "Back to SkyCast"}</Link>
            </section>
        </main>
    );
}
