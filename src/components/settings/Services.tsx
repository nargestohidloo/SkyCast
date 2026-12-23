import { CheckCircle2 } from "lucide-react";
import { Panel, Row, useSettings } from "./Shared";

export function Subscription() {
    const { t } = useSettings();
    return (
        <Panel title={t("Subscription", "اشتراک")} description={t("Your current SkyCast plan and included features.", "طرح فعلی اسکای‌کست و امکانات در دسترس.")}>
            <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-4 dark:border-blue-400/20 dark:bg-blue-500/[0.06] sm:p-5">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{t("Current plan", "طرح فعلی")}</p>
                <div className="mt-1 flex flex-wrap items-baseline gap-2">
                    <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">SkyCast {t("Free", "رایگان")}</h3>
                    <span className="rounded-md border border-blue-100 bg-white px-2 py-0.5 text-[11px] font-medium text-blue-700 dark:border-blue-400/20 dark:bg-[#1b2b40] dark:text-blue-300">{t("Active", "فعال")}</span>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t("All current features are included.", "همه قابلیت‌های فعلی در دسترس هستند.")}</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
                {[t("Seven-day forecasts and CSV reports", "پیش‌بینی هفتگی و گزارش CSV"), t("Interactive weather maps", "نقشه‌های تعاملی"), t("Saved cities and favorites", "شهرهای ذخیره‌شده و محبوب")].map(feature => (
                    <p className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2.5 text-sm text-slate-700 transition-colors hover:border-blue-100 hover:bg-blue-50/30 dark:border-[#2d4058] dark:bg-[#0d1b2d]/45 dark:text-slate-200 dark:hover:border-[#405c7e]" key={feature}>
                        <CheckCircle2 size={16} className="shrink-0 text-blue-600 dark:text-blue-400" />{feature}
                    </p>
                ))}
            </div>
            <Row title={t("Billing", "پرداخت‌ها")} text={t("SkyCast has no paid plans or payment provider.", "در حال حاضر طرح پولی و درگاه پرداخت وجود ندارد.")}>
                <span className="text-xs text-slate-500 dark:text-slate-400">{t("No charges", "بدون هزینه")}</span>
            </Row>
        </Panel>
    );
}
