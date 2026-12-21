import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import LocaleProvider from "@/i18n/LocaleProvider";
import { isLocale } from "@/i18n/routing";

export default async function LocaleLayout({
    children,
    params,
}: {
    children: ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    if (!isLocale(locale)) {
        notFound();
    }

    return <LocaleProvider locale={locale}>{children}</LocaleProvider>;
}
