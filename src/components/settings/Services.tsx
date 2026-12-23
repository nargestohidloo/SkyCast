import { CheckCircle2 } from "lucide-react";
import { Panel, Row, useSettings } from "./Shared";

export function Subscription() {
    const { t } = useSettings();
    return (
        <Panel title={t("Your plan", "طرح فعلی")} description={t("A quick look at the features available in SkyCast.", "نگاهی به امکاناتی که در اسکای‌کست در دسترس داری.")}>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-sky-50 p-4 dark:bg-blue-500/[0.08]">
                <div>
                    <p className="text-xs font-medium text-blue-700 dark:text-sky-300">{t("Current plan", "طرح فعلی")}</p>
                    <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">SkyCast {t("Free", "رایگان")}</h3>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-[#1b2b40] dark:text-sky-200">{t("Active", "فعال")}</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
                {[t("Seven-day forecasts and CSV reports", "پیش‌بینی هفتگی و گزارش CSV"), t("Interactive weather maps", "نقشه‌های تعاملی"), t("Saved cities and favorites", "شهرهای ذخیره‌شده و محبوب")].map(feature => (
                    <p className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-sm text-slate-700 dark:bg-[#0d1b2d] dark:text-slate-200" key={feature}>
                        <CheckCircle2 size={16} className="shrink-0 text-blue-600 dark:text-sky-300" />{feature}
                    </p>
                ))}
            </div>
            <Row title={t("Billing", "پرداخت‌ها")} text={t("SkyCast has no paid plans or payment provider.", "در حال حاضر طرح پولی و درگاه پرداخت وجود نداره.")}>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{t("No charges", "بدون هزینه")}</span>
            </Row>
        </Panel>
    );
}
