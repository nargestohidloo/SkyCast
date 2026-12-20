import { CheckCircle2 } from "lucide-react";
import { Panel, Row, Toggle, Notice, useSettings } from "./Shared";

export function Notifications() {
    const { settings, change, notice, t } = useSettings();
    return (
        <Panel title={t("Notifications", "اعلان‌ها")} description={t("Forecast updates appear in the header while SkyCast is open.", "وقتی برنامه باز است، اعلان‌های شهر پیش‌فرض در هدر نمایش داده می‌شوند.")}>
            <Toggle title={t("In-app notifications", "اعلان داخل برنامه")} checked={settings.inApp} onChange={inApp => change({ inApp })} />
            <Toggle title={t("Weather updates", "وضعیت آب‌وهوا")} text={t("Current temperature and today’s range.", "دمای فعلی و بازه دمای امروز.")}
                disabled={!settings.inApp} checked={settings.updates} onChange={updates => change({ updates })} />
            <Toggle title={t("Weather alerts", "هشدارهای جوی")} text={t("Today’s forecast for thunderstorms, heavy rain or snow. No official warning feed is connected.", "پیش‌بینی رعدوبرق، بارش سنگین یا برف امروز. سرویس هشدار رسمی متصل نیست.")}
                disabled={!settings.inApp} checked={settings.alerts} onChange={alerts => change({ alerts })} />
            <Toggle title={t("Email notifications", "اعلان ایمیلی")} text={t("Email delivery is not configured.", "سرویس ارسال ایمیل متصل نیست.")} checked={false} disabled />
            <Notice>{notice}</Notice>
        </Panel>
    );
}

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
