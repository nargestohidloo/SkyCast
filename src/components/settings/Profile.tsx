import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { Camera, Check, CloudSun, ShieldCheck, Sparkles, UserRound } from "lucide-react";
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
        context.fillStyle = "#eaf2ff";
        context.fillRect(0, 0, 256, 256);
        const scale = Math.min(256 / image.width, 256 / image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        context.drawImage(image, (256 - width) / 2, (256 - height) / 2, width, height);
    }
    image.close();
    return canvas.toDataURL("image/jpeg", .88);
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
            <section className="relative isolate min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(15,35,70,0.05)] dark:border-[#263b55] dark:bg-[#111f33] dark:shadow-none sm:rounded-[24px]">
                <div className="relative isolate overflow-hidden bg-[#102744] px-4 py-5 text-white sm:px-7 sm:py-7">
                    <Image src="/images/mountain.png" alt="" fill sizes="100vw" quality={90} className="-z-30 object-cover object-[center_72%]" />
                    <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#08182d]/95 via-[#12345a]/85 to-[#1d4d7a]/65" />
                    <div className="absolute -end-5 -bottom-8 -z-10 text-white/[0.08]"><CloudSun size={132} strokeWidth={0.8} /></div>

                    <div className="relative flex min-w-0 flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:gap-5 sm:text-start">
                        <div className="relative size-[88px] shrink-0 rounded-full bg-white/15 p-1 shadow-xl shadow-black/20 ring-1 ring-white/35 backdrop-blur-sm sm:size-[96px]">
                            <div className="grid size-full place-items-center overflow-hidden rounded-full bg-[#dbeafe] text-2xl font-semibold text-[#17406b]">
                                {image
                                    ? <Image unoptimized src={image} alt={t("Profile photo", "عکس پروفایل")} width={256} height={256} className="size-full rounded-full object-cover object-center" />
                                    : user ? user.name.slice(0, 1).toUpperCase() : <UserRound size={34} />}
                            </div>
                            {!user && <span className="absolute bottom-0 end-0 grid size-7 place-items-center rounded-full border-2 border-[#17395d] bg-sky-300 text-[#08213c]"><Sparkles size={13} /></span>}
                        </div>

                        <div className="min-w-0 flex-1">
                            <div className="mb-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-sky-200">{t("Your profile", "پروفایل شما")}</span>
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-blue-50 backdrop-blur">
                                    <span className={user ? "size-1.5 rounded-full bg-emerald-300" : "size-1.5 rounded-full bg-sky-300"} />
                                    {user ? t("Signed in", "واردشده") : t("Guest mode", "حالت مهمان")}
                                </span>
                            </div>
                            <h2 className="wrap-anywhere text-xl font-semibold tracking-tight sm:text-2xl">{settings.name}</h2>
                            <p className="mx-auto mt-1.5 max-w-lg truncate text-xs leading-5 text-blue-100/85 sm:mx-0 sm:text-sm">
                                {user?.email || t("Your preferences are saved in this browser.", "تنظیماتت در همین مرورگر ذخیره می‌شن.")}
                            </p>
                        </div>
                        <div className="hidden shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-medium text-blue-50 backdrop-blur sm:flex">
                            <ShieldCheck size={15} className="text-sky-200" />
                            {user ? t("Personal account", "حساب شخصی") : t("Browser profile", "پروفایل مرورگر")}
                        </div>
                    </div>
                </div>

                <div className="bg-white px-4 py-4 dark:bg-[#111f33] sm:px-7 sm:py-5">
                    {!user && (
                        <div className="mb-4 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/80 px-3.5 py-3 dark:border-blue-400/15 dark:bg-blue-400/[0.07] sm:px-4">
                            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-white text-blue-600 shadow-sm dark:bg-blue-400/10 dark:text-blue-300"><Sparkles size={16} /></span>
                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t("You’re using SkyCast as a guest", "الان به‌عنوان مهمان از اسکای‌کست استفاده می‌کنی")}</p>
                                <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">{t("Create an account to keep your profile and preferences with you when you sign in again.", "حساب بساز تا پروفایل و ترجیحاتت با ورود دوباره همراهت بمونن.")}</p>
                            </div>
                        </div>
                    )}
                    <AccountControls />
                </div>
            </section>

            <Panel title={t("Personal information", "اطلاعات شخصی")}
                description={!user ? t("Sign in to add a photo, username and contact details.", "برای افزودن عکس، نام کاربری و اطلاعات تماس وارد شوید.") : t("Keep your account details and profile photo up to date.", "اطلاعات حساب و عکس پروفایلت رو به‌روز نگه دار.")}>
                <form onSubmit={save} className="space-y-4 sm:space-y-5">
                    {user && (
                        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-[#2a405b] dark:bg-[#16283e]">
                            <div className="size-12 shrink-0 overflow-hidden rounded-full bg-blue-100 ring-2 ring-white shadow-sm dark:bg-[#263f5e] dark:ring-[#1c3049]">
                                {image
                                    ? <Image unoptimized src={image} alt="" width={48} height={48} className="size-full rounded-full object-cover" />
                                    : <span className="grid size-full place-items-center text-lg font-semibold text-blue-700 dark:text-blue-200">{user.name.slice(0, 1).toUpperCase()}</span>}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t("Profile photo", "عکس پروفایل")}</p>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t("Square images work best. JPG, PNG or WebP · up to 5 MB.", "عکس مربعی بهتر نمایش داده می‌شه. JPG، PNG یا WebP · حداکثر ۵ مگابایت")}</p>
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
                                                setNotice(t("Save changes to apply.", "برای اعمال تغییرات ذخیره کنید."));
                                            } catch { setNotice(t("Choose a JPG, PNG or WebP under 5 MB.", "یک تصویر JPG، PNG یا WebP زیر ۵ مگابایت انتخاب کنید.")); }
                                            finally { setBusy(false); }
                                        }} />
                                </label>
                                {image && <button type="button" className="rounded-xl px-2 py-2 text-xs font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-400/10 dark:hover:text-rose-300" onClick={() => setImage(null)}>{t("Remove", "حذف")}</button>}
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
