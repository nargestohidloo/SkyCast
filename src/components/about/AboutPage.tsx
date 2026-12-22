"use client";

import Image from "next/image";
import { useState } from "react";
import {
    ArrowUpRight,
    Camera,
    CloudSun,
    Code2,
    CodeXml,
    BriefcaseBusiness,
    ExternalLink,
    Github,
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

const skillMark = (skill: string) => {
    if (skill === "Tailwind CSS") return "TW";
    if (skill === "JavaScript") return "JS";
    if (skill === "TypeScript") return "TS";
    if (skill === "Next.js") return "N";
    if (skill === "GitHub") return "GH";
    return skill.slice(0, 2).toUpperCase();
};

export default function AboutPage() {
    const { text } = useLocale();
    const [photoAvailable, setPhotoAvailable] = useState(true);

    const cardClass =
        "rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.035)] dark:border-0 dark:bg-slate-900/90 dark:shadow-[0_10px_30px_rgba(0,0,0,0.12)] sm:p-6";

    return (
        <MainLayout
            headerTitle={text("About the Developer", "درباره توسعه‌دهنده")}
            headerSubtitle={text(
                "A little about the person behind SkyCast.",
                "آشنایی کوتاه با کسی که SkyCast رو ساخته."
            )}
        >
            <div className="w-full min-w-0 space-y-5 pb-4">
                <section className={`${cardClass} relative isolate overflow-hidden !p-0`}>
                    <div className="pointer-events-none absolute -right-20 -top-28 -z-10 size-80 rounded-full bg-blue-100/80 blur-3xl dark:bg-blue-500/[0.09]" />
                    <div className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 size-72 rounded-full bg-indigo-100/50 blur-3xl dark:bg-indigo-500/[0.06]" />
                    <div className="flex flex-col items-center gap-6 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8 lg:p-10">
                        <div className="relative shrink-0">
                            <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-blue-400/30 via-indigo-400/15 to-transparent blur-md" />
                            <div className="relative grid size-36 place-items-center overflow-hidden rounded-[1.7rem] bg-gradient-to-br from-blue-100 to-indigo-100 text-3xl font-bold text-blue-700 ring-1 ring-white/80 dark:from-blue-500/15 dark:to-indigo-500/10 dark:text-blue-200 dark:ring-white sm:size-44">
                                {photoAvailable ? (
                                    <Image
                                        src="/images/mi.png"
                                        alt="Narges Tohidloo"
                                        fill
                                        sizes="176px"
                                        className="object-cover object-top"
                                        onError={() => setPhotoAvailable(false)}
                                        priority
                                    />
                                ) : (
                                    <span>NT</span>
                                )}
                            </div>
                            <span className="absolute -bottom-2 -right-2 grid size-10 place-items-center rounded-2xl border-4 border-white bg-blue-600 text-white shadow-md dark:border-slate-900">
                                <Code2 size={17} />
                            </span>
                        </div>

                        <div className="min-w-0 flex-1 text-center sm:text-start">
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-blue-50/80 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:border-0 dark:bg-blue-400/[0.08] dark:text-blue-200">
                                <Sparkles size={14} />
                                {text("The person behind SkyCast", "سازنده SkyCast")}
                            </div>
                            <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                                {text("Narges Tohidloo", "نرگس توحیدلو")}
                            </h1>
                            <p className="mt-2 text-sm font-semibold tracking-wide text-blue-700 dark:text-blue-300">
                                {text("Front-End Developer", "توسعه‌دهنده فرانت‌اند")}
                            </p>
                            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:mx-0">
                                {text(
                                    "I enjoy building thoughtful, responsive web experiences and turning ideas into interfaces that feel clear and easy to use.",
                                    "علاقه‌مند به ساخت تجربه‌های دیجیتال؛ جایی که خلاقیت و تکنولوژی کنار هم قرار می‌گیرن تا ایده‌ها به واقعیت تبدیل بشن."
                                )}
                            </p>
                            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                                <a
                                    href="tel:+989915476334"
                                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md hover:shadow-blue-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                                >
                                    <Phone size={16} />
                                    {text("Contact me", "تماس با من")}
                                </a>
                                <a
                                    href="https://github.com/nargestohidloo"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/70 dark:border-0 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-blue-400/30 dark:hover:bg-slate-800"
                                >
                                    <CodeXml size={16} />
                                    GitHub
                                    <ArrowUpRight size={14} />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)]">
                    <section className={cardClass}>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                                <Code2 size={20} />
                            </span>
                            <div>
                                <h2 className="font-semibold text-slate-900 dark:text-white">
                                    {text("A little about me", "کمی درباره من")}
                                </h2>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                    {text("What I enjoy building", "چیزهایی که دوست دارم بسازم")}
                                </p>
                            </div>
                        </div>
                        <div className="space-y-3.5 text-sm leading-7 text-slate-600 dark:text-slate-300">
                            <p>
                                {text(
                                    "I'm Narges, a front-end developer who enjoys building websites and engaging user experiences. I mainly work with JavaScript, alongside React, Next.js, TypeScript and Tailwind CSS.",
                                    "من نرگس هستم، توسعه‌دهنده فرانت‌اند و علاقه‌مند به ساخت وب‌سایت‌ها و تجربه‌های کاربری جذاب. بیشتر تمرکزم روی JavaScript هست و در کنار اون با React، Next.js، TypeScript و Tailwind CSS کار می‌کنم."
                                )}
                            </p>
                            <p>
                                {text(
                                    "What I enjoy about front-end development is the combination of programming logic and creativity — turning ideas into real, interactive and useful interfaces. I enjoy exploring new tools, tackling coding challenges and improving the quality of my projects.",
                                    "چیزی که فرانت‌اند رو برام جذاب می‌کنه، ترکیب منطق برنامه‌نویسی و خلاقیته؛ اینکه بتونم ایده‌ها رو به رابط‌های کاربری واقعی، تعاملی و کاربردی تبدیل کنم. از تجربه کردن ابزارهای جدید، روبه‌رو شدن با چالش‌های برنامه‌نویسی و بهتر کردن کیفیت پروژه‌هام لذت می‌برم."
                                )}
                            </p>
                        </div>
                    </section>

                    <section className={cardClass}>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                                <Sparkles size={20} />
                            </span>
                            <div>
                                <h2 className="font-semibold text-slate-900 dark:text-white">
                                    {text("Tools I work with", "ابزارهایی که باهاشون کار می‌کنم")}
                                </h2>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                    {text("My current toolkit", "ابزارهای اصلی من")}
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                            {skills.map((skill) => (
                                <div
                                    key={skill}
                                    className="group flex min-h-12 items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/70 hover:shadow-sm dark:border-0 dark:bg-slate-950/55 dark:hover:border-blue-400/40 dark:hover:bg-blue-500/[0.08]"
                                >
                                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white text-[10px] font-bold text-blue-700 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-800 dark:text-blue-300 dark:shadow-none dark:ring-slate-600/50">
                                        {skillMark(skill)}
                                    </span>
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 sm:text-sm">
                                        {skill}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <section className={`${cardClass} relative overflow-hidden`}>
                    <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-sky-100/70 blur-3xl dark:bg-sky-500/[0.07]" />
                    <div className="relative">
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">
                                    <CloudSun size={21} />
                                </span>
                                <div>
                                    <h2 className="font-semibold text-slate-900 dark:text-white">SkyCast</h2>
                                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                        {text("A project built with curiosity", "پروژه‌ای از روی علاقه به یادگیری و ساختن")}
                                    </p>
                                </div>
                            </div>
                            <span className="rounded-full border border-sky-200/70 bg-sky-50/80 px-3 py-1 text-[11px] font-semibold text-sky-700 dark:border-0 dark:bg-sky-400/[0.07] dark:text-sky-300">
                                {text("Featured project", "پروژه منتخب")}
                            </span>
                        </div>
                        <p className="max-w-4xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                            {text(
                                "SkyCast brings everything you need to keep up with the weather into one place — from detailed forecasts and air quality updates to exploring different cities and interactive maps. You can check the weather, discover new places and get a clearer picture of what's happening around the world, all in one simple dashboard.",
                                "اسکای‌کست همه‌چیزی رو که برای دنبال کردن وضعیت آب‌وهوا نیاز داری، یه‌جا جمع کرده؛ از پیش‌بینی‌های دقیق و اطلاعات کیفیت هوا گرفته تا جست‌وجو و بررسی شهرهای مختلف و نقشه‌های تعاملی. می‌تونی وضعیت هوا رو بررسی کنی، شهرهای جدید رو ببینی و توی یه داشبورد ساده، تصویر کامل‌تری از شرایط آب‌وهوایی نقاط مختلف داشته باشی."
                            )}
                        </p>
                        <a
                            href="https://github.com/nargestohidloo/SkyCast"
                            target="_blank"
                            rel="noreferrer"
                            className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-blue-500/10 dark:hover:text-blue-300"
                        >
                            {text("Explore project", "مشاهده پروژه")}
                            <ExternalLink size={15} />
                        </a>
                    </div>
                </section>

                <section className={cardClass}>
                    <div className="mb-5">
                        <h2 className="font-semibold text-slate-900 dark:text-white">
                            {text("Find me online", "راه‌های ارتباطی")}
                        </h2>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {text("Feel free to connect.", "خوشحال می‌شم باهام در ارتباط باشی.")}
                        </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {socialLinks.map(({ label, detail, href, icon: Icon }, index) => {
                            const accentStyles = [
                                { icon: "text-slate-800 dark:text-white", tile: "bg-slate-100 dark:bg-slate-700/70", hover: "group-hover:bg-slate-200 dark:group-hover:bg-slate-600/70" },
                                { icon: "text-blue-700 dark:text-blue-300", tile: "bg-blue-50 dark:bg-blue-500/10", hover: "group-hover:bg-blue-100 dark:group-hover:bg-blue-500/20" },
                                { icon: "text-pink-600 dark:text-pink-300", tile: "bg-pink-50 dark:bg-pink-500/10", hover: "group-hover:bg-pink-100 dark:group-hover:bg-pink-500/20" },
                            ][index];
                            return (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group relative flex min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-50 p-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/[0.06] dark:border-slate-700/60 dark:from-slate-800/80 dark:to-slate-900/80 dark:hover:border-slate-600 dark:hover:shadow-black/20"
                                >
                                    <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${accentStyles.tile} ${accentStyles.hover} ${accentStyles.icon} transition-colors`}>
                                        <Icon size={19} strokeWidth={2} />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-bold text-slate-800 dark:text-slate-100">{label}</span>
                                        <span className="mt-0.5 block truncate text-xs text-slate-500 dark:text-slate-400">{detail}</span>
                                    </span>
                                    <ArrowUpRight size={16} className="shrink-0 text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-300" />
                                    <span className="pointer-events-none absolute inset-x-4 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-blue-400/70 via-indigo-400/50 to-transparent transition-transform duration-300 group-hover:scale-x-100" />
                                </a>
                            );
                        })}
                        <a
                            href="tel:+989915476334"
                            className="group relative flex min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50/80 to-white p-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-950/[0.06] dark:border-emerald-500/20 dark:from-emerald-500/[0.08] dark:to-slate-900/80 dark:hover:border-emerald-500/40 dark:hover:shadow-black/20"
                        >
                            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-700 transition-colors group-hover:bg-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:group-hover:bg-emerald-500/25">
                                <Phone size={19} strokeWidth={2} />
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="block text-sm font-bold text-slate-800 dark:text-slate-100">
                                    {text("Phone", "شماره تماس")}
                                </span>
                                <span className="mt-0.5 block truncate text-xs text-slate-500 dark:text-slate-400" dir="ltr">
                                    09915476334
                                </span>
                            </span>
                            <ArrowUpRight size={16} className="shrink-0 text-emerald-600/60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:text-emerald-400/60 dark:group-hover:text-emerald-300" />
                            <span className="pointer-events-none absolute inset-x-4 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-emerald-400/70 to-transparent transition-transform duration-300 group-hover:scale-x-100" />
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
