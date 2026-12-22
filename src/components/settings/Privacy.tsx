"use client";

import { Download, Trash2 } from "lucide-react";
import { useState } from "react";
import { storageKey } from "@/components/account/AccountProvider";
import { Notice, Panel, Row, secondary, Toggle, useSettings } from "./Shared";

export default function Privacy() {
    const { settings, change, t, notice, setNotice } = useSettings();
    const [busy, setBusy] = useState(false);
    const key = (name: string) => storageKey(name);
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
            const data = {
                profile: { displayName: settings.name },
                settings,
                theme: localStorage.getItem("skycast.theme"),
                recent: read("recentCities"),
                cities: read("cities"),
                favorites: read("cities2"),
            };
            const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
            const link = document.createElement("a");
            link.href = url;
            link.download = "SkyCast-data.json";
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            setNotice(t("Your local data export is ready. Keep it private.", "خروجی اطلاعات محلی آماده است. از آن محافظت کن."));
        } catch { setNotice(t("Export failed. Try again.", "خروجی آماده نشد. دوباره تلاش کن.")); }
        finally { setBusy(false); }
    }

    return (
        <Panel title={t("Privacy & data", "حریم خصوصی و داده‌ها")} description={t("Your preferences, recent places and favorites are stored in this browser. Clearing browser data may remove them.", "ترجیحات، مکان‌های اخیر و علاقه‌مندی‌هات در همین مرورگر ذخیره می‌شن و با پاک کردن داده‌های مرورگر ممکنه حذف بشن.")}>
            <Toggle title={t("Search history", "تاریخچه جست‌وجو")} text={t("Remember the last five places opened in Cities. Turning this off pauses history without deleting it.", "پنج مکان اخیر در شهرها حفظ می‌شه. خاموش کردن، ثبت رو متوقف می‌کنه و سابقه رو پاک نمی‌کنه.")}
                checked={settings.history} onChange={history => change({ history })} />
            <Row title={t("Recent places", "مکان‌های اخیر")}>
                <button className={secondary} onClick={() => clear(true)}><Trash2 size={15} />{t("Clear history", "پاک کردن تاریخچه")}</button>
            </Row>
            <Row title={t("Saved cities", "شهرهای ذخیره‌شده")} text={t("Includes favorites and cached forecasts.", "شامل علاقه‌مندی‌ها و پیش‌بینی‌های ذخیره‌شده.")}>
                <button className={secondary} onClick={() => clear(false)}>{t("Clear cities", "پاک کردن شهرها")}</button>
            </Row>
            <Row title={t("Download your data", "دریافت اطلاعات محلی")} text={t("Export your display name, preferences, recent places and saved cities as JSON.", "نام نمایشی، ترجیحات، مکان‌های اخیر و شهرهای ذخیره‌شده رو به‌صورت JSON دریافت کن.")}>
                <button className={secondary} disabled={busy} onClick={download}><Download size={15} />{t("Export JSON", "خروجی JSON")}</button>
            </Row>
            <Notice>{notice}</Notice>
        </Panel>
    );
}
