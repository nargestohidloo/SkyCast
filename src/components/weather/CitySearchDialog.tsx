"use client";

import { Search, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useLocale } from "@/i18n/LocaleProvider";

type CitySearchDialogProps = {
    open: boolean;
    query: string;
    onQueryChange: (value: string) => void;
    onClose: () => void;
    onSubmit: () => void;
};

export default function CitySearchDialog({
    open,
    query,
    onQueryChange,
    onClose,
    onSubmit,
}: CitySearchDialogProps) {
    const { t } = useLocale();
    const dialog = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const element = dialog.current;
        if (!element) return;

        if (open && !element.open) element.showModal();
        if (!open && element.open) element.close();
    }, [open]);

    return (
        <dialog
            ref={dialog}
            onCancel={onClose}
            onClick={event => {
                if (event.target === event.currentTarget) onClose();
            }}
            aria-labelledby="city-search-title"
            className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-blue-100 bg-white p-0 text-slate-800 shadow-xl backdrop:bg-slate-950/40 backdrop:backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
            <form
                onSubmit={event => {
                    event.preventDefault();
                    if (query.trim()) onSubmit();
                }}
                className="space-y-4 p-4 sm:p-5"
            >
                <div className="flex items-center gap-2">
                    <Search size={18} className="shrink-0 text-blue-600 dark:text-blue-400" />
                    <h2 id="city-search-title" className="min-w-0 flex-1 text-sm font-semibold">
                        {t("changeCity")}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label={t("close")}
                        className="rounded-full p-1.5 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                        <X size={17} />
                    </button>
                </div>

                <label className="flex h-10 items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/60 px-3 transition focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:focus-within:border-blue-500 dark:focus-within:ring-blue-950">
                    <input
                        autoFocus
                        type="search"
                        value={query}
                        onChange={event => onQueryChange(event.target.value)}
                        placeholder={t("searchCity")}
                        aria-label={t("searchCity")}
                        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
                    />
                </label>

                <div className="flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                        {t("cancel")}
                    </button>
                    <button
                        type="submit"
                        disabled={!query.trim()}
                        className="flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Search size={14} />
                        {t("search")}
                    </button>
                </div>
            </form>
        </dialog>
    );
}
