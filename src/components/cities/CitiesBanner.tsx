import Image from "next/image";
import { Plus } from "lucide-react";
import type { CitiesBannerProps } from "@/types/types";
import { useLocale } from "@/i18n/LocaleProvider";

export default function CitiesBanner({ onAddCity }: CitiesBannerProps) {
    const { t } = useLocale();
    return (
        <section className="relative isolate flex min-h-36 flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl bg-blue-950 p-5 text-white sm:px-8">
            <Image src="/images/mountain.png" alt="" fill sizes="100vw"
                className="-z-20 object-cover object-[center_78%]" />
            <div className="absolute inset-0 -z-10 bg-linear-to-r rtl:bg-linear-to-l from-[#102954]/95 via-[#21487c]/40 to-transparent" />
            <div>
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t("myCities")}</h1>
                <p className="mt-2 text-sm text-blue-50">{t("citiesDescription")}</p>
            </div>
            <button onClick={() => onAddCity?.(true)}
                className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-blue-900 shadow-md transition hover:bg-blue-50 active:scale-95">
                <Plus size={18} /> {t("addCity")}
            </button>
        </section>
    );
}
