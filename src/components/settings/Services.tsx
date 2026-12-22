import { CheckCircle2 } from "lucide-react";
import { Panel, Row, Toggle, Notice, useSettings } from "./Shared";

export function Subscription() {
    const { t } = useSettings();
    return (
        <Panel title={t("Subscription", "اشتراک")}>
            <div className="rounded-2xl bg-linear-to-br from-blue-950 to-blue-700 p-6 text-white">
                <p className="text-sm text-blue-100">{t("Current plan", "طرح فعلی")}</p>
                <h3 className="mt-1 text-2xl font-semibold">SkyCast {t("Free", "رایگان")}</h3>
                <p className="mt-4 text-sm">{t("All current features are included.", "همه قابلیت‌های فعلی در دسترس هستند.")}</p>
            </div>
            {[t("Seven-day forecasts and CSV reports", "پیش‌بینی هفتگی و گزارش CSV"), t("Interactive weather maps", "نقشه‌های تعاملی"), t("Saved cities and favorites", "شهرهای ذخیره‌شده و محبوب")].map(feature => (
                <p className="flex items-center gap-2 text-sm" key={feature}><CheckCircle2 size={17} className="text-blue-600" />{feature}</p>
            ))}
            <Row title={t("Billing", "پرداخت‌ها")} text={t("SkyCast has no paid plans or payment provider.", "در حال حاضر طرح پولی و درگاه پرداخت وجود ندارد.")}><span className="text-sm text-slate-500">{t("No charges", "بدون هزینه")}</span></Row>
        </Panel>
    );
}
