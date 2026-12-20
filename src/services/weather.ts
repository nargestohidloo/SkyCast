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
        typeof payload.current.temperature_2m !== "number" ||
        typeof payload.current.weather_code !== "number" ||
        !Array.isArray(payload.daily.time) ||
        !isNumberArray(payload.daily.temperature_2m_max) ||
        !isNumberArray(payload.daily.temperature_2m_min) ||
        !isNumberArray(payload.hourly.temperature_2m) ||
        !Array.isArray(payload.hourly.time)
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
        typeof payload.current.european_aqi !== "number" ||
        typeof payload.current.uv_index !== "number" ||
        !Array.isArray(payload.hourly.time) ||
        !Array.isArray(payload.hourly.european_aqi)
    ) {
        throw new Error("Air quality API returned an invalid response");
    }

    return payload as unknown as { current: AirQuality; hourly: HourlyAQI };
}
