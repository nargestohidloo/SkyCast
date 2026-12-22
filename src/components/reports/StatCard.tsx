import type { LucideIcon } from "lucide-react";

interface StatCardProps {
    icon: LucideIcon;
    title: string;
    value: string;
    detail: string;
}

export default function StatCard({ icon: Icon, title, value, detail }: StatCardProps) {
    return (
        <article className="rounded-2xl bg-white p-3.5 shadow-sm sm:p-4">
            <h2 className="flex items-center gap-2 text-sm text-slate-600"><Icon size={18} className="text-blue-600" />{title}</h2>
            <p className="mt-3 text-2xl font-semibold tracking-tight sm:text-2xl">{value}</p>
            <p className="mt-1 text-xs text-slate-500">{detail}</p>
        </article>
    );
}
