import { CheckCircle2 } from "lucide-react";
import { Panel, Row, useSettings } from "./Shared";

export function Subscription() {
    const { t } = useSettings();
    return (
        <Panel title={t("Subscription", "اشتراک")}>
            <div className="relative isolate overflow-hidden rounded-2xl border border-blue-400/20 bg-linear-to-br from-[#102b4c] via-[#123c68] to-[#17608a] p-6 text-white shadow-lg shadow-blue-950/10 dark:border-sky-300/15 dark:from-[#10233b] dark:via-[#12304e] dark:to-[#17466a] dark:shadow-black/20">
                <p className="text-sm text-blue-100/90">{t("Current plan", "طرح فعلی")}</p>
                <h3 className="mt-1 text-2xl font-semibold">SkyCast {t("Free", "رایگان")}</h3>
                <p className="mt-4 text-sm text-blue-50/90">{t("All current features are included.", "همه قابلیت‌های فعلی در دسترس هستند.")}</p>
            </div>
            {[t("Seven-day forecasts and CSV reports", "پیش‌بینی هفتگی و گزارش CSV"), t("Interactive weather maps", "نقشه‌های تعاملی"), t("Saved cities and favorites", "شهرهای ذخیره‌شده و محبوب")].map(feature => (
                <p className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200" key={feature}><CheckCircle2 size={17} className="text-blue-600" />{feature}</p>
            ))}
            <Row title={t("Billing", "پرداخت‌ها")} text={t("SkyCast has no paid plans or payment provider.", "در حال حاضر طرح پولی و درگاه پرداخت وجود ندارد.")}><span className="text-sm text-slate-500 dark:text-slate-400">{t("No charges", "بدون هزینه")}</span></Row>
        </Panel>
    );
}
