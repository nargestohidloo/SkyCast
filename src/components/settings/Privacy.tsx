import { Download, Trash2 } from "lucide-react";
import { useState } from "react";
import { storageKey } from "@/components/account/AccountProvider";
import { getLogins } from "./Sessions";
import { Notice, Panel, Row, secondary, Toggle, useSettings } from "./Shared";

const group = "rounded-xl border border-slate-200/80 bg-slate-50/35 px-1.5 py-1 dark:border-[#2d4058] dark:bg-[#0d1b2d]/35";

export default function Privacy() {
    const { user, settings, change, t, notice, setNotice } = useSettings();
    const [busy, setBusy] = useState(false);
    const key = (name: string) => storageKey(name, user?.id);
    function read(name: string) {
        return JSON.parse(localStorage.getItem(key(name)) ?? "[]");
    }

    function clear(history: boolean) {
        const question = history ? t("Clear recent searches?", "تاریخچه جست‌وجو پاک شود؟") :
            t("Remove all saved cities and favorites from this browser?", "همه شهرهای ذخیره‌شده و محبوب این مرورگر حذف شوند؟");
        if (!window.confirm(question)) return;
        try {
            for (const name of history ? ["recentCities"] : ["cities", "cities2"]) localStorage.removeItem(key(name));
            setNotice(t("Selected data cleared.", "داده‌های انتخابی پاک شد."));
        } catch { setNotice(t("Unable to clear local storage.", "پاک‌سازی ممکن نیست.")); }
    }

    async function download() {
        setBusy(true);
        try {
            const profile = user ? {
                name: user.name, email: user.email, username: user.username, phone: user.phone,
                image: user.image, createdAt: user.createdAt, twoFactorEnabled: user.twoFactorEnabled,
            } : null;
            const data = {
                profile, settings, theme: localStorage.getItem("skycast.theme"),
                recent: read("recentCities"), cities: read("cities"), favorites: read("cities2"),
                logins: user ? await getLogins() : [],
            };
            const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
            const link = document.createElement("a");
            link.href = url;
            link.download = "SkyCast-data.json";
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            setNotice(t("Your export is ready. Keep it private.", "خروجی آماده است. از آن محافظت کنید."));
        } catch { setNotice(t("Export failed. Try again.", "خروجی آماده نشد. دوباره تلاش کنید.")); }
        finally { setBusy(false); }
    }

    return (
        <Panel title={t("Privacy & data", "حریم خصوصی و داده‌ها")} description={t("These controls apply to this profile on this browser. Manage identity and contact information in Account.", "این موارد مربوط به این پروفایل در همین مرورگر است. اطلاعات فردی در بخش حساب کاربری ویرایش می‌شود.")}>
            <div className={group}>
                <Toggle title={t("Search history", "تاریخچه جست‌وجو")} text={t("Remember the last five places opened in Cities. Turning this off pauses history without deleting it.", "پنج مکان اخیر در شهرها حفظ می‌شود. خاموش کردن، ثبت را متوقف می‌کند و سابقه را پاک نمی‌کند.")}
                    checked={settings.history} onChange={history => change({ history })} />
            </div>
            <div className={group}>
                <Row title={t("Recent places", "مکان‌های اخیر")}>
                    <button className={secondary} onClick={() => clear(true)}><Trash2 size={15} />{t("Clear history", "پاک کردن تاریخچه")}</button>
                </Row>
            </div>
            <div className={group}>
                <Row title={t("Saved cities", "شهرهای ذخیره‌شده")} text={t("Includes favorites and cached forecasts.", "شامل علاقه‌مندی‌ها و پیش‌بینی‌های ذخیره‌شده.")}>
                    <button className={secondary} onClick={() => clear(false)}>{t("Clear cities", "پاک کردن شهرها")}</button>
                </Row>
            </div>
            <div className={group}>
                <Row title={t("Download your data", "دریافت اطلاعات شخصی")} text={t("JSON file with profile, login history and local weather data. No credentials or session tokens.", "فایل JSON شامل پروفایل، سابقه ورود و داده‌های محلی، بدون رمز و توکن ورود.")}>
                    <button className={secondary} disabled={busy} onClick={download}><Download size={15} />{t("Export JSON", "خروجی JSON")}</button>
                </Row>
            </div>
            <Notice>{notice}</Notice>
        </Panel>
    );
}
