import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { Camera, Check, ShieldCheck, UserRound } from "lucide-react";
import AccountControls from "@/components/account/AccountControls";
import { authClient } from "@/lib/auth-client";
import { field, Notice, Panel, primary, secondary, useSettings } from "./Shared";

async function photoData(file: File) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) throw new Error();
    const image = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const context = canvas.getContext("2d");
    if (context) {
        context.fillStyle = "#f1f5f9";
        context.fillRect(0, 0, 256, 256);
        const scale = Math.min(256 / image.width, 256 / image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        context.drawImage(image, (256 - width) / 2, (256 - height) / 2, width, height);
    }
    image.close();
    return canvas.toDataURL("image/jpeg", .9);
}

export default function Profile() {
    const { user, settings, change, t, notice, setNotice } = useSettings();
    const baseImage = user?.image ?? null;
    const [imageDraft, setImageDraft] = useState<{ base: string | null; value: string | null } | null>(null);
    const image = imageDraft?.base === baseImage ? imageDraft.value : baseImage;
    const updateImage = (value: string | null) => setImageDraft({ base: baseImage, value });
    const [busy, setBusy] = useState(false);

    async function save(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const name = String(form.get("name")).trim();
        if (!name) return setNotice(t("Enter your name.", "نام را وارد کنید."));
        if (!user) return change({ name });
        const username = String(form.get("username")).trim().toLowerCase();
        const phone = String(form.get("phone")).trim();
        setBusy(true);
        try {
            const result = await authClient.updateUser({ name, image, phone, ...(username ? { username } : {}) });
            setNotice(result.error ? result.error.message || t("Check your details.", "اطلاعات را بررسی کنید.") : t("Profile saved.", "پروفایل ذخیره شد."));
        } catch {
            setNotice(t("Unable to save. Try again.", "ذخیره نشد. دوباره تلاش کن."));
        } finally { setBusy(false); }
    }

    return (
        <>
            <section className="overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm shadow-slate-900/[0.025] dark:border-[#2d4562] dark:bg-[#111f33]">
                <div className="flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:p-5">
                    <div className="size-[72px] shrink-0 overflow-hidden rounded-full border-2 border-white bg-sky-50 shadow-sm ring-2 ring-sky-100 dark:border-[#496585] dark:bg-[#1b2b40] dark:ring-blue-400/20">
                        {image
                            ? <Image unoptimized src={image} alt={t("Profile photo", "عکس پروفایل")} width={256} height={256} className="size-full rounded-full object-contain" />
                            : user ? <span className="grid size-full place-items-center text-2xl font-semibold text-blue-700 dark:text-sky-200">{user.name.slice(0, 1).toUpperCase()}</span>
                                : <span className="grid size-full place-items-center text-slate-400"><UserRound size={28} /></span>}
                    </div>
                    <div className="min-w-0 flex-1">
                        <div className="mb-1 flex flex-wrap items-center gap-2">
                            <span className="text-xs font-medium text-blue-700 dark:text-sky-300">{t("Profile overview", "نمای کلی پروفایل")}</span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-blue-500/10 dark:text-slate-300">
                                <span className={user ? "size-1.5 rounded-full bg-emerald-500" : "size-1.5 rounded-full bg-slate-400"} />
                                {user ? t("Signed in", "واردشده") : t("Guest mode", "حالت مهمان")}
                            </span>
                        </div>
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">{settings.name}</h2>
                        <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">{user?.email || t("Your preferences are saved in this browser.", "تنظیماتت در همین مرورگر ذخیره می‌شن.")}</p>
                    </div>
                    <div className="hidden items-center gap-1.5 text-xs text-slate-400 sm:flex">
                        <ShieldCheck size={15} />{user ? t("Personal account", "حساب شخصی") : t("Browser profile", "پروفایل مرورگر")}
                    </div>
                </div>
                <div className="border-t border-slate-100 bg-sky-50/50 p-3.5 dark:border-[#263b55] dark:bg-[#14263d]">
                    {!user && <div className="mb-3 text-xs leading-5 text-slate-600 dark:text-slate-300">
                        {t("Create an account to keep your profile and preferences when you sign in again.", "حساب بساز تا پروفایل و تنظیماتت با ورود دوباره همراهت بمونن.")}
                    </div>}
                    <AccountControls />
                </div>
            </section>

            <Panel title={t("Personal information", "اطلاعات شخصی")}
                description={!user ? t("Your display name is saved in this browser. Sign in to manage contact details and a profile photo.", "نام نمایشی در همین مرورگر ذخیره می‌شه. برای مدیریت اطلاعات تماس و عکس پروفایل وارد شو.") : t("Manage the details connected to your SkyCast account.", "اطلاعات متصل به حساب اسکای‌کست رو مدیریت کن.")}>
                <form onSubmit={save} className="space-y-4">
                    {user && (
                        <div className="flex min-w-0 flex-col gap-3 rounded-xl bg-sky-50/70 p-3 dark:bg-blue-500/[0.07] sm:flex-row sm:items-center">
                            <div className="size-10 shrink-0 overflow-hidden rounded-full border border-sky-100 bg-white dark:border-[#40536c] dark:bg-[#1b2b40]">
                                {image
                                    ? <Image unoptimized src={image} alt="" width={48} height={48} className="size-full rounded-full object-contain" />
                                    : <span className="grid size-full place-items-center text-sm font-semibold text-blue-700 dark:text-sky-200">{user.name.slice(0, 1).toUpperCase()}</span>}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{t("Profile photo", "عکس پروفایل")}</p>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t("JPG, PNG or WebP · up to 5 MB", "JPG، PNG یا WebP · حداکثر ۵ مگابایت")}</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <label className={secondary + " relative cursor-pointer overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/30"}>
                                    <Camera size={15} />{t("Change photo", "تغییر عکس")}
                                    <input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy}
                                        className="absolute inset-0 cursor-pointer opacity-0" onChange={async event => {
                                            const file = event.target.files?.[0];
                                            event.target.value = "";
                                            if (!file) return;
                                            setBusy(true);
                                            try {
                                                updateImage(await photoData(file));
                                                setNotice(t("Save changes to apply.", "برای اعمال تغییرات ذخیره کن."));
                                            } catch { setNotice(t("Choose a JPG, PNG or WebP under 5 MB.", "یک تصویر JPG، PNG یا WebP زیر ۵ مگابایت انتخاب کن.")); }
                                            finally { setBusy(false); }
                                        }} />
                                </label>
                                {image && <button type="button" className="rounded-lg px-2.5 py-2 text-xs font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-400/10 dark:hover:text-rose-300" onClick={() => updateImage(null)}>{t("Remove", "حذف")}</button>}
                            </div>
                        </div>
                    )}
                    <div className="grid gap-3.5 text-sm font-medium sm:grid-cols-2 sm:gap-4">
                        <label>{t("Full name", "نام و نام خانوادگی")}<input name="name" required maxLength={40} autoComplete="name" defaultValue={settings.name} className={field} /></label>
                        {user && <>
                            <label>{t("Username", "نام کاربری")}<input dir="ltr" name="username" required={!!user.username} pattern="[a-zA-Z0-9_.]{3,30}" title={t("3–30 letters, numbers, dots or underscores", "۳ تا ۳۰ حرف، عدد، نقطه یا زیرخط")} maxLength={30} defaultValue={user.username ?? ""} placeholder="skywatcher" className={field} /></label>
                            <label>{t("Phone number", "شماره تلفن")}<input dir="ltr" type="tel" name="phone" autoComplete="tel" pattern="[+]?[0-9]{7,15}" defaultValue={user.phone ?? ""} placeholder="+989123456789" className={field} /></label>
                            <label>{t("Sign-in email", "ایمیل ورود")}<input dir="ltr" disabled value={user.email} className={field} /></label>
                        </>}
                    </div>
                    <Notice>{notice}</Notice>
                    <div className="flex justify-end border-t border-slate-100 pt-3 dark:border-slate-800">
                        <button className={primary} disabled={busy}><Check size={16} />{t("Save changes", "ذخیره تغییرات")}</button>
                    </div>
                </form>
            </Panel>
        </>
    );
}
