import type { Metadata } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import AccountProvider from "@/components/account/AccountProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkyCast",
  description: "Local weather, interactive maps and seven-day forecasts for your cities.",
};

const themeScript = `
  try {
    const saved = localStorage.getItem('skycast.theme');
    document.documentElement.dataset.theme = saved === 'dark' || (!saved && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  } catch {}
`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const requestHeaders = await headers();
  const locale = requestHeaders.get("x-skycast-locale") === "fa" ? "fa" : "en";
  const direction = locale === "fa" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={direction} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="min-h-screen antialiased"><AccountProvider locale={locale}>{children}</AccountProvider></body>
    </html>
  );
}
