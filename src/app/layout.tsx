import type { Metadata } from "next";
import type { ReactNode } from "react";
import AccountProvider from "@/components/account/AccountProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkyCast",
  description: "Local weather, interactive maps and seven-day forecasts for your cities.",
};

// Apply the saved palette before the browser paints the first page.
const themeScript = `
  try {
    const saved = localStorage.getItem('skycast.theme');
    document.documentElement.dataset.theme = saved === 'dark' || (!saved && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  } catch {}
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="min-h-screen antialiased"><AccountProvider>{children}</AccountProvider></body>
    </html>
  );
}
