import type { LucideIcon } from "lucide-react";

interface StatCardProps {
    icon: LucideIcon;
    title: string;
    value: string;
    detail: string;
}

export default function StatCard({ icon: Icon, title, value, detail }: StatCardProps) {
    return (
        <article className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-[#2a405a] dark:bg-[#101e31] dark:shadow-black/20 sm:p-5">
            <h2 className="flex items-center gap-2 text-sm text-slate-600"><Icon size={18} className="text-blue-600" />{title}</h2>
            <p className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{value}</p>
            <p className="mt-1 text-xs text-slate-500">{detail}</p>
        </article>
    );
}
