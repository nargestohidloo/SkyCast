import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Camera, Check, Mail, UserRound } from "lucide-react";
import AccountControls from "@/components/account/AccountControls";
import { authClient } from "@/lib/auth-client";
import { field, Notice, Panel, primary, secondary, useSettings } from "./Shared";

async function photoData(file: File) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) throw new Error();
    const image = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 192;
    const size = Math.min(image.width, image.height);
    canvas.getContext("2d")?.drawImage(image, (image.width - size) / 2, (image.height - size) / 2, size, size, 0, 0, 192, 192);
    image.close();
    return canvas.toDataURL("image/jpeg", .85);
}

export default function Profile() {
    const { user, settings, change, t, notice, setNotice } = useSettings();
    const [image, setImage] = useState(user?.image ?? null);
    const [busy, setBusy] = useState(false);
    const [emailNotice, setEmailNotice] = useState("");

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

    async function updateEmail(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const values = new FormData(form);
        const newEmail = String(values.get("email")).trim().toLowerCase();
        setBusy(true);
        try {
            const result = await authClient.changeEmail({ newEmail }, {
                headers: { authorization: "Confirm " + encodeURIComponent(String(values.get("password"))) },
            });
            if (result.error || (await authClient.getSession()).data?.user.email !== newEmail) throw new Error();
            setEmailNotice(t("Sign-in email changed.", "ایمیل ورود تغییر کرد."));
            window.location.reload();
        } catch {
            setEmailNotice(t("Check your password and choose an unused email.", "رمز را بررسی و ایمیل دیگری انتخاب کنید."));
        } finally {
            form.reset();
            setBusy(false);
        }
    }

    return (
        <>
            <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <div className="relative isolate flex items-center gap-4 bg-blue-950 p-6 text-white sm:p-8">
                    <Image src="/images/mountain.png" alt="" fill sizes="760px" className="-z-20 object-cover object-[center_72%]" />
                    <div className="absolute inset-0 -z-10 bg-linear-to-r from-blue-950/95 via-blue-900/70 to-blue-900/30 rtl:rotate-180" />
                    <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-white/60 bg-white/15 text-2xl font-semibold backdrop-blur-md sm:size-20">
                        {image ? <Image unoptimized src={image} alt="" width={80} height={80} /> : user ? user.name.slice(0, 1).toUpperCase() : <UserRound size={32} />}
                    </div>
                    <div className="min-w-0">
                        <h2 className="truncate text-xl font-semibold">{settings.name}</h2>
                        <p className="mt-1 truncate text-sm text-blue-100">{user?.email || t("Guest profile · This browser", "مهمان · همین مرورگر")}</p>
                    </div>
                </div>
                <AccountControls />
            </section>
            <Panel title={t("Personal information", "اطلاعات شخصی")}
                description={!user ? t("Sign in to add a photo, username and contact details.", "برای افزودن عکس، نام کاربری و اطلاعات تماس وارد شوید.") : undefined}>
                <form onSubmit={save} className="space-y-5">
                    {user && (
                        <div className="flex flex-wrap items-center gap-3">
                            <label className={secondary + " relative cursor-pointer overflow-hidden focus-within:ring-2"}>
                                <Camera size={16} />{t("Upload photo", "انتخاب تصویر")}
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
                            {image && <button type="button" className="text-sm text-slate-600" onClick={() => setImage(null)}>{t("Remove photo", "حذف تصویر")}</button>}
                            <span className="text-xs text-slate-500">JPG, PNG, WebP · 5 MB</span>
                        </div>
                    )}
                    <div className="grid gap-4 text-sm font-medium sm:grid-cols-2">
                        <label>{t("Full name", "نام و نام خانوادگی")}<input name="name" required maxLength={40} autoComplete="name" defaultValue={settings.name} className={field} /></label>
                        {user && <>
                            <label>{t("Username", "نام کاربری")}<input dir="ltr" name="username" required={!!user.username} pattern="[a-zA-Z0-9_.]{3,30}" title="3–30 letters, numbers, dots or underscores" maxLength={30} defaultValue={user.username ?? ""} placeholder="skywatcher" className={field} /></label>
                            <label>{t("Phone number", "شماره تلفن")}<input dir="ltr" type="tel" name="phone" autoComplete="tel" pattern="[+]?[0-9]{7,15}" defaultValue={user.phone ?? ""} placeholder="+989123456789" className={field} /></label>
                            <label>{t("Sign-in email", "ایمیل ورود")}<input dir="ltr" disabled value={user.email} className={field} /></label>
                        </>}
                    </div>
                    <Notice>{notice}</Notice>
                    <div className="flex justify-end border-t border-slate-100 pt-4">
                        <button className={primary} disabled={busy}><Check size={16} />{t("Save changes", "ذخیره تغییرات")}</button>
                    </div>
                </form>
            </Panel>
            {user && <Panel title={t("Change email", "تغییر ایمیل")} description={t("This replaces your sign-in email immediately. Email ownership is not verified.", "ایمیل ورود فوراً تغییر می‌کند. مالکیت ایمیل بررسی نمی‌شود.")}>
                <form onSubmit={updateEmail} className="space-y-4">
                    <div className="grid gap-4 text-sm sm:grid-cols-2">
                        <label>{t("New email", "ایمیل جدید")}<input className={field} type="email" name="email" dir="ltr" required /></label>
                        <label>{t("Current password", "رمز فعلی")}<input className={field} type="password" autoComplete="current-password" name="password" maxLength={128} required /></label>
                    </div>
                    <Notice>{emailNotice}</Notice>
                    <button className={secondary} disabled={busy}><Mail size={16} />{t("Update email", "تغییر ایمیل")}</button>
                </form>
            </Panel>}
        </>
    );
}
