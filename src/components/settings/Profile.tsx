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
    const [image, setImage] = useState(user?.image ?? null);
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        setImage(user?.image ?? null);
    }, [user?.image]);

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
            setNotice(t("Unable to save. Try again.", "ذخیره نشد. دوباره تلاش کنید."));
        } finally { setBusy(false); }
    }

    return (
        <>
            <section className="relative min-w-0 overflow-hidden rounded-2xl border border-blue-100/90 bg-gradient-to-br from-white via-sky-50/70 to-blue-50/80 shadow-[0_6px_20px_rgba(30,64,120,0.05)] dark:border-[#2d4562] dark:from-[#132238] dark:via-[#14263d] dark:to-[#172f4b]">
                <div className="relative flex min-w-0 flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
                    <div className="size-[76px] shrink-0 overflow-hidden rounded-full border-2 border-white bg-slate-100 ring-4 ring-sky-200/70 shadow-md shadow-blue-900/10 dark:border-[#496585] dark:bg-[#1b2b40] dark:ring-blue-400/20 sm:size-[84px]">
                        {image
                            ? <Image unoptimized src={image} alt={t("Profile photo", "عکس پروفایل")} width={256} height={256} className="size-full rounded-full object-contain" />
                            : user ? <span className="grid size-full place-items-center text-2xl font-semibold text-slate-600 dark:text-slate-200">{user.name.slice(0, 1).toUpperCase()}</span>
                                : <span className="grid size-full place-items-center text-slate-400 dark:text-slate-400"><UserRound size={30} strokeWidth={1.6} /></span>}
                    </div>
                    <div className="min-w-0 flex-1">
                        <div className="mb-1.5 flex flex-wrap items-center gap-2">
                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{t("Your profile", "پروفایل شما")}</span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-600 dark:border-[#344963] dark:bg-[#18283d] dark:text-slate-300">
                                <span className={user ? "size-1.5 rounded-full bg-emerald-500" : "size-1.5 rounded-full bg-slate-400"} />
                                {user ? t("Signed in", "واردشده") : t("Guest mode", "حالت مهمان")}
                            </span>
                        </div>
                        <h2 className="wrap-anywhere text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-xl">{settings.name}</h2>
                        <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">
                            {user?.email || t("Your preferences are saved in this browser.", "تنظیماتت در همین مرورگر ذخیره می‌شن.")}
                        </p>
                    </div>
                    <div className="hidden shrink-0 items-center gap-2 text-xs text-slate-500 dark:text-slate-400 sm:flex">
                        <ShieldCheck size={16} strokeWidth={1.7} />
                        {user ? t("Personal account", "حساب شخصی") : t("Browser profile", "پروفایل مرورگر")}
                    </div>
                </div>
                <div className="border-t border-blue-100/80 bg-white/65 px-4 py-4 backdrop-blur-sm dark:border-[#2d4562] dark:bg-[#101f33]/45 sm:px-5">
                    {!user && (
                        <div className="mb-4 rounded-xl border border-blue-100 bg-gradient-to-r from-sky-50 to-white px-3.5 py-3 dark:border-blue-400/15 dark:from-blue-500/10 dark:to-[#17263b]">
                            <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{t("You’re using SkyCast as a guest", "الان به‌عنوان مهمان از اسکای‌کست استفاده می‌کنی")}</p>
                            <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{t("Create an account to keep your profile and preferences when you sign in again.", "حساب بساز تا پروفایل و ترجیحاتت با ورود دوباره همراهت بمونن.")}</p>
                        </div>
                    )}
                    <AccountControls />
                </div>
            </section>

            <Panel title={t("Personal information", "اطلاعات شخصی")}
                description={!user ? t("Your display name is saved in this browser. Sign in to manage contact details and a profile photo.", "نام نمایشی در همین مرورگر ذخیره می‌شه. برای مدیریت اطلاعات تماس و عکس پروفایل وارد شو.") : t("Manage the details connected to your SkyCast account.", "اطلاعات متصل به حساب اسکای‌کست رو مدیریت کن.")}>
                <form onSubmit={save} className="space-y-4 sm:space-y-5">
                    {user && (
                        <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-blue-100/80 bg-gradient-to-r from-sky-50/70 to-white p-3 dark:border-[#344963] dark:from-[#172d47] dark:to-[#14243a] sm:flex-row sm:items-center sm:p-3.5">
                            <div className="size-11 shrink-0 overflow-hidden rounded-full border border-blue-100 bg-white shadow-sm dark:border-[#40536c] dark:bg-[#1b2b40]">
                                {image
                                    ? <Image unoptimized src={image} alt="" width={48} height={48} className="size-full rounded-full object-contain" />
                                    : <span className="grid size-full place-items-center text-base font-semibold text-slate-600 dark:text-slate-200">{user.name.slice(0, 1).toUpperCase()}</span>}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{t("Profile photo", "عکس پروفایل")}</p>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t("JPG, PNG or WebP · up to 5 MB", "JPG، PNG یا WebP · حداکثر ۵ مگابایت")}</p>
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
                                                setImage(await photoData(file));
                                                setNotice(t("Save changes to apply.", "برای اعمال تغییرات ذخیره کن."));
                                            } catch { setNotice(t("Choose a JPG, PNG or WebP under 5 MB.", "یک تصویر JPG، PNG یا WebP زیر ۵ مگابایت انتخاب کن.")); }
                                            finally { setBusy(false); }
                                        }} />
                                </label>
                                {image && <button type="button" className="rounded-lg px-2.5 py-2 text-xs font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-400/10 dark:hover:text-rose-300" onClick={() => setImage(null)}>{t("Remove", "حذف")}</button>}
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
                    <div className="flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
                        <button className={primary} disabled={busy}><Check size={16} />{t("Save changes", "ذخیره تغییرات")}</button>
                    </div>
                </form>
            </Panel>
        </>
    );
}
