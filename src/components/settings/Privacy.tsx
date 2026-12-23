import { Trash2 } from "lucide-react";
import { useState } from "react";
import { storageKey } from "@/components/account/AccountProvider";
import { Notice, Panel, Row, secondary, Toggle, useSettings } from "./Shared";

export default function Privacy() {
    const { user, settings, change, t, notice, setNotice } = useSettings();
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


    return (
        <Panel title={t("Privacy & data", "حریم خصوصی و داده‌ها")} description={t("These controls apply to this profile on this browser. Manage identity and contact information in Account.", "این موارد مربوط به این پروفایل در همین مرورگر است. اطلاعات فردی در بخش حساب کاربری ویرایش می‌شود.")}>
            <Toggle title={t("Search history", "تاریخچه جست‌وجو")} text={t("Remember the last five places opened in Cities. Turning this off pauses history without deleting it.", "پنج مکان اخیر در شهرها حفظ می‌شود. خاموش کردن، ثبت را متوقف می‌کند و سابقه را پاک نمی‌کند.")}
                checked={settings.history} onChange={history => change({ history })} />
            <Row title={t("Recent places", "مکان‌های اخیر")} text={t("Clear the list of places you recently opened in Cities.", "فهرست مکان‌هایی را که اخیراً در بخش شهرها باز کردی پاک کن.")}>
                <button className={secondary} onClick={() => clear(true)}><Trash2 size={15} />{t("Clear history", "پاک کردن تاریخچه")}</button>
            </Row>
            <Row title={t("Saved cities", "شهرهای ذخیره‌شده")} text={t("Includes favorites and cached forecasts.", "شامل علاقه‌مندی‌ها و پیش‌بینی‌های ذخیره‌شده.")}>
                <button className={secondary} onClick={() => clear(false)}>{t("Clear cities", "پاک کردن شهرها")}</button>
            </Row>
            <Notice>{notice}</Notice>
        </Panel>
    );
}
