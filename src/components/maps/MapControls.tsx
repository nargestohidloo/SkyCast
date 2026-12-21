"use client";

import { House, Minus, Plus } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Map } from "leaflet";

export default function MapControls({ map, onHome }: { map: Map; onHome: () => void }) {
    const { t } = useLocale();
    return (
        <div className="maps-leaflet-controls absolute end-4 top-4 z-[500] grid overflow-hidden rounded-2xl border border-white/80 bg-white/95 text-[#35516f] shadow-[0_8px_24px_rgba(22,46,76,0.18)] backdrop-blur-md dark:border-[#405774] dark:bg-[#17283e]/95 dark:text-[#dceaff] [&_button]:flex [&_button]:size-11 [&_button]:items-center [&_button]:justify-center [&_button]:transition-colors [&_button:hover]:bg-[#edf4fc] dark:[&_button:hover]:bg-[#2b4563] [&_button:focus-visible]:outline-offset-[-3px]">
            <button aria-label={t("zoomIn")} onClick={() => map.zoomIn()}><Plus size={18} strokeWidth={2} /></button>
            <button aria-label={t("zoomOut")} onClick={() => map.zoomOut()}><Minus size={18} strokeWidth={2} /></button>
            <button aria-label={t("returnHomeCity")} onClick={onHome}><House size={17} strokeWidth={1.9} /></button>
        </div>
    );
}
