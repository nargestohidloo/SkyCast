"use client";

import { useState, type FormEvent } from "react";
import { Check, UserRound } from "lucide-react";
import { field, Notice, Panel, primary, useSettings } from "./Shared";

export default function Profile() {
    const { settings, change, t, notice } = useSettings();
    const [name, setName] = useState(settings.name);

    function save(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const value = name.trim();
        if (!value) return;
        change({ name: value.slice(0, 40) });
    }

    return (
        <Panel title={t("Local profile", "پروفایل محلی")}
            description={t("Your display name is saved only in this browser. SkyCast does not need an account to use its weather features.", "اسم نمایشی فقط در همین مرورگر ذخیره می‌شه. برای استفاده از امکانات آب‌وهوای اسکای‌کست نیازی به حساب کاربری نداری.")}>
            <div className="flex items-center gap-4 rounded-xl bg-blue-50/70 p-4 dark:bg-slate-800">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-blue-700 dark:bg-slate-700 dark:text-blue-300">
                    <UserRound size={22} />
                </span>
                <div className="min-w-0">
                    <p className="text-sm font-semibold">{name || t("Guest", "مهمان")}</p>
                    <p className="mt-1 text-xs text-slate-500">{t("This device only", "فقط روی همین دستگاه")}</p>
                </div>
            </div>
            <form onSubmit={save} className="space-y-4">
                <label className="block text-sm font-medium">
                    {t("Display name", "نام نمایشی")}
                    <input value={name} onChange={event => setName(event.target.value)} required maxLength={40} autoComplete="nickname" className={field} />
                </label>
                <Notice>{notice}</Notice>
                <div className="flex justify-end border-t border-slate-100 pt-4">
                    <button className={primary} disabled={!name.trim() || name.trim() === settings.name}>
                        <Check size={16} />{t("Save changes", "ذخیره تغییرات")}
                    </button>
                </div>
            </form>
        </Panel>
    );
}
