import { useEffect, useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useLocale } from "@/i18n/LocaleProvider";
import { Notice, Panel, Row, secondary, useSettings } from "./Shared";

export type Login = { device: string; signedIn: number };

export async function getLogins(): Promise<Login[]> {
    const response = await fetch("/api/login-history", { cache: "no-store" });
    if (!response.ok) throw new Error();
    return response.json();
}

function deviceName(agent: string, unknownLabel: string) {
    const os = agent.match(/Android|iPhone|iPad|Windows|Macintosh|Linux/)?.[0];
    const browser = agent.includes("Edg/") ? "Edge" : agent.match(/Chrome|Firefox|Safari/)?.[0];
    return [browser, os].filter(Boolean).join(" · ") || unknownLabel;
}

export default function Sessions() {
    const { t, fa, settings } = useSettings();
    const { locale } = useLocale();
    const { data } = authClient.useSession();
    const [sessions, setSessions] = useState<(typeof authClient.$Infer.Session.session)[]>([]);
    const [logins, setLogins] = useState<Login[]>([]);
    const [failed, setFailed] = useState(false);
    const [busy, setBusy] = useState(false);
    const [revision, setRevision] = useState(0);
    const currentId = data?.session.id;

    useEffect(() => {
        let active = true;
        Promise.all([authClient.listSessions(), getLogins()]).then(([result, history]) => {
            if (!active) return;
            if (!result.data) throw new Error();
            setSessions(result.data);
            setLogins(history);
            setFailed(false);
        }).catch(() => { if (active) setFailed(true); });
        return () => { active = false; };
    }, [currentId, revision]);

    async function revoke(token?: string) {
        if (!token && !window.confirm(t("Sign out on every device, including this one?", "از همه دستگاه‌ها از جمله این دستگاه خارج می‌شوید؟"))) return;
        setBusy(true);
        try {
            const result = token ? await authClient.revokeSession({ token }) : await authClient.revokeSessions();
            if (result.error) throw new Error();
            if (!token) window.location.replace(`/${locale}/account?mode=login`);
            else setRevision(n => n + 1);
        } catch { setFailed(true); }
        finally { setBusy(false); }
    }

    const date = (value: number | Date) => new Date(value).toLocaleString(fa ? "fa-IR" : "en-US", {
        dateStyle: "medium", timeStyle: "short", hour12: settings.clock === "12",
    });

    return (
        <>
            <Panel title={t("Active devices", "دستگاه‌های فعال")} description={t("Each entry is a signed-in browser session.", "هر ردیف یک نشست مرورگر است.")}>
                {sessions.map(session => (
                    <Row key={session.id} title={deviceName(session.userAgent || "", t("Unknown device", "دستگاه نامشخص"))} text={date(session.createdAt)}>
                        {session.id === currentId ? <span className="text-sm font-medium text-blue-600 dark:text-sky-300">{t("This device", "این دستگاه")}</span> :
                            <button className={secondary} disabled={busy} onClick={() => revoke(session.token)}>{t("Sign out", "خروج")}</button>}
                    </Row>
                ))}
                {failed && <Notice><button className="underline" onClick={() => setRevision(n => n + 1)}>{t("Could not load or update sessions. Retry", "خطا در نشست‌ها، تلاش مجدد")}</button></Notice>}
                <button className={secondary} disabled={busy} onClick={() => revoke()}>{t("Sign out of all devices", "خروج از همه دستگاه‌ها")}</button>
            </Panel>
            <Panel title={t("Login history", "تاریخچه ورود")} description={t("Last 20 successful sign-ins since tracking began.", "۲۰ ورود موفق اخیر از زمان شروع ثبت.")}>
                {!logins.length && <p className="text-sm text-slate-500 dark:text-slate-400">{t("No entries available.", "سابقه‌ای موجود نیست.")}</p>}
                <ul className="max-h-60 space-y-2 overflow-auto">
                    {logins.map(({ device, signedIn }, i) => <li key={i} className="flex min-w-0 flex-wrap items-center gap-2 rounded-lg border border-slate-200/70 bg-slate-50/40 px-3 py-2.5 text-sm text-slate-700 dark:border-[#2d4058] dark:bg-[#0d1b2d]/35 dark:text-slate-200">
                        {/Android|iPhone|iPad/.test(device) ? <Smartphone size={17} /> : <Monitor size={17} />}
                        {deviceName(device, t("Unknown device", "دستگاه نامشخص"))}<span className="ms-auto max-w-full text-end text-xs text-slate-500">{date(signedIn)}</span>
                    </li>)}
                </ul>
            </Panel>
        </>
    );
}
