import { expect, test, type Page } from "@playwright/test";

const dates = Array.from({ length: 7 }, (_, index) => {
  const date = new Date();
  date.setDate(date.getDate() + index);
  return date.toISOString().slice(0, 10);
});

const weather = {
  latitude: 35.7,
  longitude: 51.4,
  generationtime_ms: 0.1,
  utc_offset_seconds: 12600,
  timezone: "Asia/Tehran",
  timezone_abbreviation: "GMT+3:30",
  elevation: 1200,
  current_units: {},
  current: {
    time: "2026-12-22T12:00",
    interval: 900,
    temperature_2m: 18,
    relative_humidity_2m: 45,
    apparent_temperature: 17,
    is_day: 1,
    weather_code: 1,
    wind_speed_10m: 12,
    wind_direction_10m: 180,
  },
  daily_units: {},
  daily: {
    time: dates,
    weather_code: [1, 2, 3, 1, 0, 2, 1],
    temperature_2m_max: [20, 21, 19, 22, 23, 20, 18],
    temperature_2m_min: [10, 11, 9, 12, 13, 10, 8],
    apparent_temperature_max: [19, 20, 18, 21, 22, 19, 17],
    apparent_temperature_min: [9, 10, 8, 11, 12, 9, 7],
    sunrise: dates.map(date => `${date}T06:30`),
    sunset: dates.map(date => `${date}T17:00`),
    precipitation_sum: [0, 1.2, 0, 2.4, 0, 0.5, 0],
    uv_index_max: [3, 4, 3, 5, 6, 4, 2],
  },
  hourly_units: {},
  hourly: {
    time: dates.flatMap(date => [`${date}T12:00`, `${date}T13:00`]),
    temperature_2m: Array(14).fill(18),
    apparent_temperature: Array(14).fill(17),
    relative_humidity_2m: Array(14).fill(45),
    wind_speed_10m: Array(14).fill(12),
    wind_direction_10m: Array(14).fill(180),
  },
};

async function mockSkyCastApis(page: Page) {
  await page.route("**/api/auth/**", route =>
    route.fulfill({ status: 200, contentType: "application/json", body: "null" })
  );

  await page.route("**/v1/forecast?**", route =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(weather) })
  );

  await page.route("**/v1/search?**", route =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        results: [{
          id: 2643743,
          name: "London",
          country: "United Kingdom",
          latitude: 51.5072,
          longitude: -0.1276,
        }],
      }),
    })
  );

  await page.route("**/tile.openstreetmap.org/**", route => route.abort());
  await page.route("**/nominatim.openstreetmap.org/**", route => route.abort());
}

test.describe("Settings, Maps and Reports", () => {
  test.beforeEach(async ({ page }) => {
    await mockSkyCastApis(page);
  });

  test("Settings categories switch and expose the active section", async ({ page }) => {
    await page.goto("/en/settings");

    const navigation = page.getByRole("navigation", { name: "Settings categories" });
    const preferences = navigation.getByRole("button", { name: "Preferences" });

    await expect(navigation).toBeVisible();
    await preferences.click();

    await expect(preferences).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("heading", { name: "Preferences", exact: true }).first()).toBeVisible();
  });

  test("Maps layer controls update the selected metric", async ({ page }) => {
    await page.goto("/en/maps");

    const temperature = page.getByRole("button", { name: "Temperature" });
    const wind = page.getByRole("button", { name: "Wind" });

    await expect(temperature).toHaveAttribute("aria-pressed", "true");
    await wind.click();

    await expect(wind).toHaveAttribute("aria-pressed", "true");
    await expect(temperature).toHaveAttribute("aria-pressed", "false");
  });

  test("Maps city search returns a selectable result", async ({ page }) => {
    await page.goto("/en/maps");

    await page.getByRole("searchbox", { name: "Search city" }).fill("London");
    await page.getByRole("button", { name: "Search", exact: true }).click();

    const london = page.getByRole("button", { name: /London.*United Kingdom/ });
    await expect(london).toBeVisible();
    await london.click();

    await expect(page.getByRole("heading", { name: "London" })).toBeVisible();
  });

  test("Reports render the seven-day chart and switch to precipitation", async ({ page }) => {
    await page.goto("/en/reports");

    await expect(page.getByRole("heading", { name: "Seven-day outlook" })).toBeVisible();

    const temperature = page.getByRole("button", { name: "Temperature", exact: true });
    const precipitation = page.getByRole("button", { name: "Precipitation", exact: true });

    await expect(temperature).toHaveAttribute("aria-pressed", "true");
    await precipitation.click();

    await expect(precipitation).toHaveAttribute("aria-pressed", "true");
    await expect(temperature).toHaveAttribute("aria-pressed", "false");
    await expect(page.getByRole("table")).toBeVisible();
  });

  test("Reports remain usable in Persian", async ({ page }) => {
    await page.goto("/fa/reports");

    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByRole("table")).toBeVisible();
  });
});
