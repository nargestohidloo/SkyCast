"use client";

import { House, Minus, Plus } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Map } from "leaflet";

export default function MapControls({ map, onHome }: { map: Map; onHome: () => void }) {
    const { t } = useLocale();
    return (
        <div className="absolute right-3 top-3 z-[500] grid divide-y divide-slate-100 overflow-hidden rounded-xl bg-white text-slate-800 shadow-md [&_button]:p-3 [&_button:hover]:bg-blue-50">
            <button aria-label={t("zoomIn")} onClick={() => map.zoomIn()}><Plus size={18} /></button>
            <button aria-label={t("zoomOut")} onClick={() => map.zoomOut()}><Minus size={18} /></button>
            <button aria-label={t("returnHomeCity")} onClick={onHome}><House size={18} /></button>
        </div>
    );
}
