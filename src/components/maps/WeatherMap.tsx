"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import type { City } from "@/types/types";
import MapControls from "./MapControls";
import { useLocale } from "@/i18n/LocaleProvider";

interface WeatherMapProps {
    city: City;
    label: string;
    zoom: number;
    onSelect: (city: City) => void;
    onHome: () => void;
}

export default function WeatherMap({ city, label, zoom, onSelect, onHome }: WeatherMapProps) {
    const { t } = useLocale();
    const container = useRef<HTMLDivElement>(null);
    const [map, setMap] = useState<LeafletMap>();
    const [offline, setOffline] = useState(false);

    useEffect(() => {
        let instance: LeafletMap | undefined;
        let observer: ResizeObserver | undefined;
        let cancelled = false;
        async function initialize() {
            const L = await import("leaflet");
            if (cancelled || !container.current) return;
            instance = L.map(container.current, { zoomControl: false, scrollWheelZoom: true });
            const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                maxZoom: 19,
            });
            tiles.on("tileerror", () => setOffline(true));
            tiles.on("tileload", () => setOffline(false));
            tiles.addTo(instance);
            let lookupId = 0;

            instance.on("click", async event => {
                const { lat, lng } = event.latlng.wrap();
                const id = ++lookupId;

                try {
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=10&addressdetails=1`
                    );

                    if (!response.ok) throw new Error(t("noMatchingLocation"));

                    const result = await response.json();
                    if (cancelled || id !== lookupId) return;

                    const address = result.address ?? {};
                    const name =
                        address.city ||
                        address.town ||
                        address.village ||
                        address.municipality ||
                        address.county ||
                        address.state ||
                        t("unknownLocation");

                    onSelect({
                        id: 0,
                        name,
                        country: address.country || "",
                        latitude: lat,
                        longitude: lng
                    });
                } catch {
                    if (!cancelled && id === lookupId) {
                        onSelect({
                            id: 0,
                            name: t("selectedLocation"),
                            country: "",
                            latitude: lat,
                            longitude: lng
                        });
                    }
                }
            });
            observer = new ResizeObserver(() => instance?.invalidateSize());
            observer.observe(container.current);
            setMap(instance);
        }
        initialize().catch(() => setOffline(true));
        return () => {
            cancelled = true;
            observer?.disconnect();
            instance?.remove();
        };
    }, [onSelect, t]);

    useEffect(() => {
        if (!map) return;

        const mapContainer = map.getContainer();
        const mapPane = map.getPane("mapPane");

        if (!mapContainer.isConnected || !mapPane) return;

        const targetZoom =
            city.id === -1 ? 17 :
            city.id === 0 ? map.getZoom() :
            Math.max(zoom, 12);

        map.setView(
            [city.latitude, city.longitude],
            targetZoom,
            { animate: false }
        );
    }, [map, city, zoom]);

    useEffect(() => {
        if (!map) return;
        let cancelled = false;
        let remove: (() => void) | undefined;
        import("leaflet").then(L => {
            if (cancelled) return;
            const badge = document.createElement("div");
            badge.textContent = label;
            badge.className = "rounded-full border-2 border-white bg-blue-700 py-2 text-center text-sm font-bold text-white shadow-lg";
            const icon = L.divIcon({ html: badge, className: "", iconSize: [100, 40], iconAnchor: [50, 20] });
            const marker = L.marker([city.latitude, city.longitude], { icon, interactive: false, keyboard: false }).addTo(map);
            remove = () => marker.remove();
        });
        return () => {
            cancelled = true;
            remove?.();
        };
    }, [map, city, label]);

    return (
        <div className="relative isolate h-[48dvh] min-h-80 overflow-hidden rounded-2xl bg-slate-100 xl:h-[65dvh]">
            <div ref={container} className="h-full w-full" aria-label={t("weatherMapLabel")} />
            {map && <MapControls map={map} onHome={onHome} />}
            {offline && <p role="status" className="absolute bottom-8 start-3 z-[500] rounded-lg bg-white p-2 text-xs shadow">{t("mapTilesUnavailable")} {t("searchCityAnyway")}</p>}
        </div>
    );
}
