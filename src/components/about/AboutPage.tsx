"use client";

import Image from "next/image";
import { useState } from "react";
import {
    ArrowUpRight,
    CloudSun,
    Code2,
    CodeXml,
    Camera,
    BriefcaseBusiness,
    Phone,
    Sparkles,
} from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { useLocale } from "@/i18n/LocaleProvider";

const socialLinks = [
    {
        label: "GitHub",
        detail: "@nargestohidloo",
        href: "https://github.com/nargestohidloo",
        icon: CodeXml,
    },
    {
        label: "LinkedIn",
        detail: "Narges Tohidloo",
        href: "https://www.linkedin.com/in/narges-tohidloo-4b7155420/",
        icon: BriefcaseBusiness,
    },
    {
        label: "Instagram",
        detail: "@narges.tohidloo",
        href: "https://instagram.com/narges.tohidloo",
        icon: Camera,
    },
];

const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS", "Git", "GitHub"];

export default function AboutPage() {
    const { text } = useLocale();
    const [photoAvailable, setPhotoAvailable] = useState(true);

    const cardClass =
        "rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-0 dark:bg-slate-900 sm:p-6";

    return (
        <MainLayout
            headerTitle={text("About the Developer", "درباره توسعه‌دهنده")}
            headerSubtitle={text(
                "A little about the person behind SkyCast.",
                "آشنایی کوتاه با کسی که SkyCast رو ساخته."
            )}
        >
            <div className="w-full min-w-0 space-y-4 pb-2">
                <section className={`${cardClass} relative overflow-hidden`}>
                    <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-blue-100/70 blur-3xl dark:bg-blue-500/10" />
                    <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
                        <div className="relative mx-auto grid size-40 shrink-0 place-items-center overflow-hidden rounded-[28px] border-0 bg-blue-50 text-3xl font-bold text-blue-700 shadow-sm dark:bg-blue-500/10 dark:text-blue-200 sm:mx-0 sm:size-48">
                            {photoAvailable ? (
                                <Image
                                    src="/images/mi.png"
                                    alt="Narges Tohidloo"
                                    fill
                                    sizes="128px"
                                    className="object-cover object-top"
                                    onError={() => setPhotoAvailable(false)}
                                    priority
                                />
                            ) : (
                                <span>NT</span>
                            )}
                        </div>

                        <div className="min-w-0 flex-1 text-center sm:text-start">
                            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-0 dark:bg-blue-500/10 dark:text-blue-200">
                                <Sparkles size={14} />
                                {text("The person behind SkyCast", "سازنده SkyCast")}
                            </div>
                            <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                                Narges Tohidloo
                            </h1>
                            <p className="mt-1 text-sm font-medium text-blue-700 dark:text-blue-300">
                                {text("Front-End Developer", "توسعه‌دهنده فرانت‌اند")}
                            </p>
                            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:mx-0">
                                {text(
                                    "I enjoy building thoughtful, responsive web experiences and turning ideas into interfaces that feel clear and easy to use.",
                                    "از ساخت تجربه‌های وب واکنش‌گرا و تبدیل ایده‌ها به رابط‌هایی ساده، کاربردی و خوش‌ساخت لذت می‌برم."
                                )}
                            </p>
                            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                                <a
                                    href="tel:+989915476334"
                                    className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                                >
                                    <Phone size={16} />
                                    {text("Contact me", "تماس با من")}
                                </a>
                                <a
                                    href="https://github.com/nargestohidloo"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-0 dark:text-slate-200 dark:hover:bg-slate-800"
                                >
                                    <CodeXml size={16} />
                                    GitHub
                                    <ArrowUpRight size={14} />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
                    <section className={cardClass}>
                        <div className="mb-4 flex items-center gap-3">
                            <span className="grid size-10 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                                <Code2 size={19} />
                            </span>
                            <div>
                                <h2 className="font-semibold text-slate-900 dark:text-white">
                                    {text("A little about me", "کمی درباره من")}
                                </h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {text("What I enjoy building", "چیزهایی که دوست دارم بسازم")}
                                </p>
                            </div>
                        </div>
                        <div className="space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                            <p>
                                {text(
                                    "I'm a front-end developer interested in creating modern interfaces that balance visual detail with usability. I enjoy learning, exploring new tools, and improving a product one thoughtful detail at a time.",
                                    "من توسعه‌دهنده فرانت‌اند هستم و به ساخت رابط‌های مدرن علاقه دارم؛ رابط‌هایی که بین ظاهر زیبا و تجربه کاربری خوب تعادل داشته باشن. یادگیری ابزارهای جدید و بهتر کردن جزئیات هر محصول برام جذابه."
                                )}
                            </p>
                            <p>
                                {text(
                                    "My main tools are React, Next.js, TypeScript and Tailwind CSS. I care about responsive layouts, reusable components and keeping the experience consistent across the app.",
                                    "ابزارهای اصلی کارم React، Next.js، TypeScript و Tailwind CSS هستن. به طراحی واکنش‌گرا، کامپوننت‌های قابل استفاده مجدد و یکپارچگی تجربه کاربری در کل برنامه اهمیت می‌دم."
                                )}
                            </p>
                        </div>
                    </section>

                    <section className={cardClass}>
                        <div className="mb-4 flex items-center gap-3">
                            <span className="grid size-10 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                                <Sparkles size={19} />
                            </span>
                            <div>
                                <h2 className="font-semibold text-slate-900 dark:text-white">
                                    {text("Tools I work with", "ابزارهایی که باهاشون کار می‌کنم")}
                                </h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {text("My current toolkit", "ابزارهای اصلی من")}
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                            {skills.map((skill, index) => (
                                <div
                                    key={skill}
                                    className="group flex min-h-12 items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/70 hover:shadow-sm dark:border-slate-700/60 dark:bg-slate-800/35 dark:hover:border-blue-400/40 dark:hover:bg-blue-500/[0.08] dark:hover:shadow-[0_6px_20px_rgba(37,99,235,0.08)]"
                                >
                                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white text-[10px] font-bold text-blue-700 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-700/70 dark:text-blue-300 dark:shadow-none dark:ring-0">
                                        {skill === "Tailwind CSS" ? "TW" : skill === "JavaScript" ? "JS" : skill === "TypeScript" ? "TS" : skill === "Next.js" ? "N" : skill === "GitHub" ? "GH" : skill.slice(0, 2).toUpperCase()}
                                    </span>
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 sm:text-sm">
                                        {skill}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <section className={cardClass}>
                    <div className="mb-4 flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                            <CloudSun size={20} />
                        </span>
                        <div>
                            <h2 className="font-semibold text-slate-900 dark:text-white">SkyCast</h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                {text("A project built with curiosity", "پروژه‌ای از روی علاقه به یادگیری و ساختن")}
                            </p>
                        </div>
                    </div>
                    <p className="max-w-4xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                        {text(
                            "SkyCast brings weather forecasts, city exploration, air quality and interactive maps together in one responsive dashboard. I built it to practice and bring together front-end development, API integration and thoughtful UI/UX decisions.",
                            "SkyCast یک داشبورد واکنش‌گراست که پیش‌بینی آب‌وهوا، جست‌وجوی شهرها، کیفیت هوا و نقشه‌های تعاملی رو کنار هم قرار می‌ده. این پروژه رو ساختم تا مهارت‌های فرانت‌اند، کار با API و تصمیم‌های مربوط به UI/UX رو در یک محصول واقعی کنار هم به کار بگیرم."
                        )}
                    </p>
                    <a
                        href="https://github.com/nargestohidloo/SkyCast"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200"
                    >
                        {text("Explore the project on GitHub", "مشاهده سورس پروژه در گیت‌هاب")}
                        <ArrowUpRight size={16} />
                    </a>
                </section>

                <section className={cardClass}>
                    <div className="mb-4">
                        <h2 className="font-semibold text-slate-900 dark:text-white">
                            {text("Find me online", "راه‌های ارتباطی")}
                        </h2>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {text("Feel free to connect.", "خوشحال می‌شم باهام در ارتباط باشی.")}
                        </p>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
                        {socialLinks.map(({ label, detail, href, icon: Icon }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition-colors hover:border-blue-200 hover:bg-blue-50/60 dark:border-slate-700/80 dark:bg-slate-800/50 dark:hover:border-blue-400/40 dark:hover:bg-blue-500/10"
                            >
                                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-blue-100 group-hover:text-blue-800 dark:bg-slate-800 dark:text-slate-200 dark:group-hover:bg-blue-500/20 dark:group-hover:text-blue-200">
                                    <Icon size={18} />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block text-sm font-semibold text-slate-800 dark:text-slate-100">{label}</span>
                                    <span className="block truncate text-xs text-slate-500 dark:text-slate-400">{detail}</span>
                                </span>
                                <ArrowUpRight size={15} className="shrink-0 text-slate-400" />
                            </a>
                        ))}
                        <a
                            href="tel:+989915476334"
                            className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition-colors hover:border-blue-200 hover:bg-blue-50/60 dark:border-slate-700/80 dark:bg-slate-800/50 dark:hover:border-blue-400/40 dark:hover:bg-blue-500/10"
                        >
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-blue-100 group-hover:text-blue-800 dark:bg-slate-800 dark:text-slate-200 dark:group-hover:bg-blue-500/20 dark:group-hover:text-blue-200">
                                <Phone size={18} />
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                                    {text("Phone", "شماره تماس")}
                                </span>
                                <span className="block truncate text-xs text-slate-500 dark:text-slate-400" dir="ltr">
                                    09915476334
                                </span>
                            </span>
                            <ArrowUpRight size={15} className="shrink-0 text-slate-400" />
                        </a>
                    </div>
                </section>

                <p className="pb-2 text-center text-xs text-slate-400 dark:text-slate-500">
                    {text("Made with care by Narges Tohidloo.", "ساخته‌شده با علاقه توسط نرگس توحیدلو.")}
                </p>
            </div>
        </MainLayout>
    );
}
