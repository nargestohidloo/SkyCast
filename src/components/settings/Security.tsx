import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { storageKey, type Account } from "@/components/account/AccountProvider";
import { danger, field, Notice, Panel, primary, useSettings } from "./Shared";
import Sessions from "./Sessions";
import TwoFactor from "./TwoFactor";

export default function Security({ user }: { user: Account }) {
    const { t } = useSettings();
    const [passwordNote, setPasswordNote] = useState("");
    const [deleteNote, setDeleteNote] = useState("");
    const [busy, setBusy] = useState(false);

    async function changePassword(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const values = new FormData(form);
        const newPassword = String(values.get("newPassword"));
        if (newPassword !== values.get("repeat")) return setPasswordNote(t("Passwords do not match.", "رمزها یکسان نیستند."));
        setBusy(true);
        try {
            const result = await authClient.changePassword({
                currentPassword: String(values.get("current")), newPassword, revokeOtherSessions: true,
            });
            if (result.error) throw new Error();
            form.reset();
            setPasswordNote(t("Password updated. Other devices signed out.", "رمز تغییر کرد و نشست‌های دیگر بسته شد."));
        } catch { setPasswordNote(t("Check your current password and try again.", "رمز فعلی را بررسی کنید.")); }
        finally { setBusy(false); }
    }

    async function remove(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        if (values.get("confirm") !== user.email) return setDeleteNote(t("Enter your exact email.", "ایمیل دقیق حساب را وارد کنید."));
        if (!confirm(t("Permanently delete your SkyCast account?", "حساب اسکای‌کست برای همیشه حذف شود؟"))) return;
        setBusy(true);
        try {
            const result = await authClient.deleteUser({ password: String(values.get("password")) });
            if (result.error) throw new Error();
            try {
                for (const key of ["skycast.preferences", "recentCities", "cities", "cities2"]) {
                    localStorage.removeItem(storageKey(key, user.id));
                }
            } finally { window.location.replace("/"); }
        } catch { setDeleteNote(t("Could not delete the account. Check your password.", "حساب حذف نشد. رمز را بررسی کنید.")); }
        finally { setBusy(false); }
    }

    return (
        <>
            <Panel title={t("Change password", "تغییر رمز عبور")} description={t("Use at least 12 characters. Other devices will be signed out.", "حداقل ۱۲ کاراکتر وارد کنید. نشست‌های دیگر بسته می‌شوند.")}>
                <form onSubmit={changePassword} className="space-y-4 text-sm">
                    <label className="block">{t("Current password", "رمز فعلی")}<input className={field} autoComplete="current-password" required type="password" name="current" maxLength={128} /></label>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <label>{t("New password", "رمز جدید")}<input className={field} autoComplete="new-password" required type="password" name="newPassword" minLength={12} maxLength={128} /></label>
                        <label>{t("Confirm password", "تکرار رمز جدید")}<input className={field} autoComplete="new-password" required type="password" name="repeat" minLength={12} maxLength={128} /></label>
                    </div>
                    <Notice>{passwordNote}</Notice>
                    <button className={primary} disabled={busy}>{t("Update password", "ثبت رمز جدید")}</button>
                </form>
            </Panel>
            <TwoFactor enabled={!!user.twoFactorEnabled} />
            <Sessions />
            <Panel title={t("Delete account", "حذف حساب")} description={t("Permanently removes your account, sessions and local data on this browser. Other browsers may retain local copies.", "حساب، نشست‌ها و داده‌های این مرورگر حذف می‌شوند. نسخه‌های محلی مرورگرهای دیگر باقی می‌مانند.")}>
                <details>
                    <summary className="cursor-pointer rounded-xl border border-rose-200 bg-rose-50/60 px-4 py-3 text-sm font-medium text-rose-700 transition hover:bg-rose-100 dark:border-rose-400/20 dark:bg-rose-400/[0.06] dark:text-rose-300 dark:hover:bg-rose-400/10 dark:hover:text-rose-200">{t("Delete my account", "حذف حساب من")}</summary>
                    <form onSubmit={remove} className="mt-4 space-y-4 text-sm">
                        <label className="block">{t("Confirm your email", "تکرار ایمیل")}<input className={field} name="confirm" required type="email" /></label>
                        <label className="block">{t("Current password", "رمز فعلی")}<input className={field} name="password" required type="password" autoComplete="current-password" maxLength={128} /></label>
                        <Notice>{deleteNote}</Notice>
                        <button className={danger} disabled={busy}>{t("Permanently delete", "حذف دائمی")}</button>
                    </form>
                </details>
            </Panel>
        </>
    );
}
