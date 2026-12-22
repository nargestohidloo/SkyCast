"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useLocale } from "@/i18n/LocaleProvider";

const key = "skycast.theme";

function apply(theme: string) {
    document.documentElement.dataset.theme = theme;
    window.dispatchEvent(new Event(key));
}

function subscribe(update: () => void) {
    function sync(event: StorageEvent) {
        if (event.key !== key) return;
        apply(event.newValue === "dark" ? "dark" : "light");
    }
    window.addEventListener(key, update);
    window.addEventListener("storage", sync);
    return () => {
        window.removeEventListener(key, update);
        window.removeEventListener("storage", sync);
    };
}

export default function ThemeSwitch() {
    const { t } = useLocale();
    const theme = useSyncExternalStore(subscribe, () => document.documentElement.dataset.theme, () => "light");

    function choose(mode: string) {
        apply(mode);
        try {
            localStorage.setItem(key, mode);
        } catch {
            // The chosen theme still works until the page reloads.
        }
    }

    return (
        <div className="flex items-center gap-1" role="group" aria-label={t("appearance")}>
            {["light", "dark"].map(mode => (
                <button key={mode} aria-pressed={theme === mode} aria-label={mode === "light" ? t("lightMode") : t("darkMode")}
                    onClick={() => choose(mode)}
                    className="grid size-8 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 aria-pressed:border-blue-600 aria-pressed:bg-blue-600 aria-pressed:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:aria-pressed:border-blue-500 dark:aria-pressed:bg-blue-600 dark:aria-pressed:text-white sm:size-9">
                    {mode === "light" ? <Sun size={17} /> : <Moon size={17} />}
                </button>
            ))}
        </div>
    );
}
