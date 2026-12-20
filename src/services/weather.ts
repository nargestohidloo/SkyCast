import type { City } from "@/types/types";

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

export async function searchCities(city: string): Promise<City[]> {
    const query = city.trim();
    if (!query) return [];

    const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=10&language=en&format=json`,
        { signal: AbortSignal.timeout(15000) }
    );

    if (!response.ok) {
        throw new Error(`City search failed (${response.status})`);
    }

    const data: { results?: City[] } = await response.json();
    if (!Array.isArray(data.results)) return [];

    return data.results.filter((result) =>
        result &&
        typeof result.name === "string" &&
        Number.isFinite(result.latitude) &&
        Number.isFinite(result.longitude)
    );
}

export async function getWeather(latitude: number, longitude: number) {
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

    return response.json();
}

export async function getAirQuality(latitude: number, longitude: number) {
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

    return response.json();
}
