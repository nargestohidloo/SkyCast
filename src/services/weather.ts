import type {
    AirQuality,
    City,
    HourlyAQI,
    WeatherApiData,
} from "@/types/types";

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function isNumberArray(value: unknown): value is number[] {
    return Array.isArray(value) && value.every(item => typeof item === "number" && Number.isFinite(item));
}

function isStringArray(value: unknown): value is string[] {
    return Array.isArray(value) && value.every(item => typeof item === "string");
}

function isNullableNumberArray(value: unknown): value is (number | null)[] {
    return Array.isArray(value) && value.every(item =>
        item === null || (typeof item === "number" && Number.isFinite(item))
    );
}

function validateCoordinates(latitude: number, longitude: number) {
    if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        latitude < -90 ||
        latitude > 90 ||
        longitude < -180 ||
        longitude > 180
    ) {
        throw new Error("Invalid geographic coordinates");
    }
}

function getGeocodingLanguage(query: string): string {
    // Detect common writing systems without Unicode property escapes,
    // keeping the check compatible with a wider range of JS runtimes.
    if (/[پچژگکی]/u.test(query)) return "fa";
    if (/[\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF]/u.test(query)) return "ar";
    if (/[\\u0400-\\u052F]/u.test(query)) return "ru";
    if (/[\\u3040-\\u30FF]/u.test(query)) return "ja";
    if (/[\\u3400-\\u4DBF\\u4E00-\\u9FFF\\uF900-\\uFAFF]/u.test(query)) return "zh";
    if (/[\\u1100-\\u11FF\\uAC00-\\uD7AF]/u.test(query)) return "ko";
    if (/[\\u0370-\\u03FF]/u.test(query)) return "el";
    if (/[\\u0590-\\u05FF]/u.test(query)) return "he";
    if (/[\\u0900-\\u097F]/u.test(query)) return "hi";
    if (/[\\u0E00-\\u0E7F]/u.test(query)) return "th";

    return "en";
}

export async function searchCities(city: string, locale?: "en" | "fa"): Promise<City[]> {
    const query = city.trim();
    if (!query) return [];

    const language = locale ?? getGeocodingLanguage(query);
    const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=10&language=${language}&format=json`,
        { signal: AbortSignal.timeout(15000) }
    );

    if (!response.ok) {
        throw new Error(`City search failed (${response.status})`);
    }

    const payload: unknown = await response.json();
    if (!isRecord(payload) || !Array.isArray(payload.results)) return [];

    return payload.results.filter((result): result is City =>
        isRecord(result) &&
        Number.isInteger(result.id) &&
        typeof result.name === "string" &&
        typeof result.country === "string" &&
        typeof result.latitude === "number" &&
        Number.isFinite(result.latitude) &&
        typeof result.longitude === "number" &&
        Number.isFinite(result.longitude)
    );
}

export async function localizeCity(city: City, locale: "en" | "fa"): Promise<City> {
    const normalizedName = city.name.trim().toLowerCase();
    if (normalizedName === "tehran" || city.name.trim() === "تهران") {
        return locale === "fa"
            ? { ...city, name: "تهران", country: "ایران" }
            : { ...city, name: "Tehran", country: "Iran" };
    }

    const containsArabicScript = /[\\u0600-\\u06FF]/.test(city.name);
    if (locale === "en" && !containsArabicScript) return city;

    try {
        const matches = await searchCities(city.name, locale);
        if (!matches.length) return city;

        const nearest = matches.reduce((best, candidate) => {
            const distance = Math.hypot(
                candidate.latitude - city.latitude,
                candidate.longitude - city.longitude
            );
            const bestDistance = Math.hypot(
                best.latitude - city.latitude,
                best.longitude - city.longitude
            );
            return distance < bestDistance ? candidate : best;
        });

        return {
            ...city,
            name: nearest.name,
            country: nearest.country || city.country,
        };
    } catch {
        return city;
    }
}

export async function getWeather(latitude: number, longitude: number): Promise<WeatherApiData> {
    validateCoordinates(latitude, longitude);

    const params = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,wind_direction_10m",
        daily: "weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,precipitation_sum,uv_index_max",
        hourly: "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m",
        forecast_days: "7",
        timezone: "auto",
    });

    const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?${params.toString()}`,
        { signal: AbortSignal.timeout(15000) }
    );

    if (!response.ok) {
        throw new Error(`Weather request failed (${response.status})`);
    }

    const payload: unknown = await response.json();
    if (
        !isRecord(payload) ||
        !isRecord(payload.current) ||
        !isRecord(payload.daily) ||
        !isRecord(payload.hourly) ||
        typeof payload.timezone !== "string" ||
        typeof payload.current.time !== "string" ||
        !Number.isFinite(payload.current.temperature_2m) ||
        !Number.isFinite(payload.current.relative_humidity_2m) ||
        !Number.isFinite(payload.current.apparent_temperature) ||
        !Number.isFinite(payload.current.is_day) ||
        !Number.isFinite(payload.current.weather_code) ||
        !Number.isFinite(payload.current.wind_speed_10m) ||
        !Number.isFinite(payload.current.wind_direction_10m) ||
        !isStringArray(payload.daily.time) ||
        !isNumberArray(payload.daily.weather_code) ||
        !isNumberArray(payload.daily.temperature_2m_max) ||
        !isNumberArray(payload.daily.temperature_2m_min) ||
        !isNumberArray(payload.daily.apparent_temperature_max) ||
        !isNumberArray(payload.daily.apparent_temperature_min) ||
        !isStringArray(payload.daily.sunrise) ||
        !isStringArray(payload.daily.sunset) ||
        !isNumberArray(payload.daily.precipitation_sum) ||
        !isNumberArray(payload.daily.uv_index_max) ||
        !isStringArray(payload.hourly.time) ||
        !isNumberArray(payload.hourly.temperature_2m) ||
        !isNumberArray(payload.hourly.apparent_temperature) ||
        !isNumberArray(payload.hourly.relative_humidity_2m) ||
        !isNumberArray(payload.hourly.wind_speed_10m) ||
        !isNumberArray(payload.hourly.wind_direction_10m)
    ) {
        throw new Error("Weather API returned an invalid response");
    }

    return payload as unknown as WeatherApiData;
}

export async function getAirQuality(latitude: number, longitude: number): Promise<{ current: AirQuality; hourly: HourlyAQI }> {
    validateCoordinates(latitude, longitude);

    const params = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current: "european_aqi,uv_index",
        timezone: "auto",
        hourly: "european_aqi",
        forecast_days: "7",
    });

    const response = await fetch(
        `https://air-quality-api.open-meteo.com/v1/air-quality?${params.toString()}`,
        { signal: AbortSignal.timeout(15000) }
    );

    if (!response.ok) {
        throw new Error(`Air quality request failed (${response.status})`);
    }

    const payload: unknown = await response.json();
    if (
        !isRecord(payload) ||
        !isRecord(payload.current) ||
        !isRecord(payload.hourly) ||
        !(payload.current.european_aqi === null || (typeof payload.current.european_aqi === "number" && Number.isFinite(payload.current.european_aqi))) ||
        !(payload.current.uv_index === null || (typeof payload.current.uv_index === "number" && Number.isFinite(payload.current.uv_index))) ||
        !isStringArray(payload.hourly.time) ||
        !isNullableNumberArray(payload.hourly.european_aqi)
    ) {
        throw new Error("Air quality API returned an invalid response");
    }

    return payload as unknown as { current: AirQuality; hourly: HourlyAQI };
}
