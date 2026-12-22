import { useState, type FormEvent } from "react";
import { QRCodeSVG } from "qrcode.react";
import { authClient } from "@/lib/auth-client";
import { field, Notice, Panel, primary, secondary, useSettings } from "./Shared";

export default function TwoFactor({ enabled }: { enabled: boolean }) {
    const { t } = useSettings();
    const [setup, setSetup] = useState<{ totpURI: string; backupCodes: string[] }>();
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState("");

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const values = new FormData(form);
        const password = String(values.get("password"));
        setBusy(true);
        setMessage("");
        try {
            if (setup) {
                const result = await authClient.twoFactor.verifyTotp({ code: String(values.get("code")) });
                if (result.error) throw new Error();
                setSetup(undefined);
                setMessage(t("Two-step verification enabled.", "ورود دومرحله‌ای فعال شد."));
            } else if (enabled) {
                const result = await authClient.twoFactor.disable({ password });
                if (result.error) throw new Error();
                setMessage(t("Two-step verification disabled.", "ورود دومرحله‌ای غیرفعال شد."));
            } else {
                const result = await authClient.twoFactor.enable({ password });
                if (result.data?.method !== "totp") throw new Error();
                setSetup(result.data);
            }
            form.reset();
        } catch {
            setMessage(t("Check your password or code and try again.", "رمز یا کد را بررسی و دوباره تلاش کنید."));
        } finally { setBusy(false); }
    }

    return (
        <Panel title={t("Two-step verification", "تأیید دومرحله‌ای")}
            description={enabled ? t("On · Authenticator app", "فعال · برنامه رمزساز") : t("Off · Add a code from an authenticator app when signing in.", "غیرفعال · هنگام ورود کد برنامه رمزساز را هم وارد کنید.")}>
            <form onSubmit={submit} className="space-y-4 text-sm">
                {setup ? <>
                    <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{t("Scan with your authenticator. Store the recovery codes privately before continuing.", "کد را با برنامه رمزساز اسکن کنید. پیش از ادامه، کدهای بازیابی را در جای امن نگه دارید.")}</p>
                    <div className="flex w-full justify-center overflow-hidden"><QRCodeSVG value={setup.totpURI} size={188} marginSize={4} className="max-w-full rounded-xl bg-white p-2" /></div>
                    <details className="rounded-xl border border-slate-200 p-3 dark:border-[#2b405b]"><summary className="cursor-pointer text-slate-700 dark:text-slate-200">{t("Manual setup key", "کلید دستی")}</summary><code className="mt-2 block break-all text-slate-700 dark:text-sky-200">{new URL(setup.totpURI).searchParams.get("secret")}</code></details>
                    <div className="grid grid-cols-1 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-700 dark:border-[#2b405b] dark:bg-[#0b1729] dark:text-slate-200 sm:grid-cols-2 sm:p-4" dir="ltr">
                        {setup.backupCodes.map(code => <span className="break-all" key={code}>{code}</span>)}
                    </div>
                    <label className="block text-slate-700 dark:text-slate-300"><input type="checkbox" required className="accent-blue-600" /> {t("I saved the recovery codes", "کدهای بازیابی را ذخیره کردم")}</label>
                    <label className="block">{t("Six-digit code", "کد شش رقمی")}<input className={field} name="code" inputMode="numeric" pattern="[0-9]{6}" autoComplete="one-time-code" required /></label>
                </> : <label className="block">{t("Current password", "رمز فعلی")}<input className={field} type="password" autoComplete="current-password" name="password" required maxLength={128} /></label>}
                <Notice>{message}</Notice>
                <button disabled={busy} className={enabled ? secondary : primary}>
                    {setup ? t("Verify code", "تأیید کد") : enabled ? t("Disable verification", "غیرفعال‌سازی") : t("Set up authenticator", "راه‌اندازی رمزساز")}
                </button>
            </form>
        </Panel>
    );
}
