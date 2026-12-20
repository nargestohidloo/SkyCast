"use client";

import { useMemo, useSyncExternalStore } from "react";
import { storageKey, useAccount } from "@/components/account/AccountProvider";
import type { City } from "@/types/types";

export const metrics = {
    temperature_2m: { title: "Temperature", unit: "°C" },
    relative_humidity_2m: { title: "Humidity", unit: "%" },
    wind_speed_10m: { title: "Wind", unit: " km/h" },
};

export type Metric = keyof typeof metrics;
export interface Preferences {
    name: string;
    home: City;
    metric: Metric;
    zoom: number;
    history: boolean;
    language: "en" | "fa";
    units: "metric" | "imperial";
    clock: "12" | "24";
    inApp: boolean;
    updates: boolean;
    alerts: boolean;
}

export const defaults: Preferences = {
    name: "Guest",
    home: { id: 112931, name: "Tehran", country: "Iran", latitude: 35.667652, longitude: 51.403595 },
    metric: "temperature_2m",
    zoom: 12,
    history: true,
    language: "en",
    units: "metric",
    clock: "24",
    inApp: false,
    updates: true,
    alerts: true,
};

const key = "skycast.preferences";

function snapshot(userId?: string) {
    try {
        return localStorage.getItem(storageKey(key, userId)) ?? "";
    } catch {
        return "";
    }
}

function parse(value: string): Preferences {
    try {
        const data = JSON.parse(value);
        if (!data?.home || !Object.hasOwn(metrics, data.metric)) return defaults;
        return { ...defaults, ...data };
    } catch {
        return defaults;
    }
}

export function readPreferences(userId?: string) {
    return parse(snapshot(userId));
}

export function savePreferences(settings: Preferences, userId?: string) {
    localStorage.setItem(storageKey(key, userId), JSON.stringify(settings));
    window.dispatchEvent(new Event(key));
}

function subscribe(update: () => void) {
    window.addEventListener(key, update);
    window.addEventListener("storage", update);
    return () => {
        window.removeEventListener(key, update);
        window.removeEventListener("storage", update);
    };
}

export function usePreferences() {
    const user = useAccount();
    const value = useSyncExternalStore(subscribe, () => snapshot(user?.id), () => "");
    return useMemo(() => {
        const settings = parse(value);
        return user ? { ...settings, name: user.name } : settings;
    }, [value, user]);
}
