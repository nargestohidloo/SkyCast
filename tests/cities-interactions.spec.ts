import { test, expect, type Page } from "@playwright/test";

const city = {
  id: 2643743,
  name: "London",
  country: "United Kingdom",
  latitude: 51.5072,
  longitude: -0.1276,
};

const dates = Array.from({ length: 7 }, (_, i) =>
  `2026-12-${String(i + 22).padStart(2, "0")}`
);

const weather = {
  timezone: "Europe/London",
  current: {
    time: "2026-12-22T12:00",
    temperature_2m: 12,
    relative_humidity_2m: 65,
    apparent_temperature: 10,
    is_day: 1,
    weather_code: 2,
    wind_speed_10m: 10,
    wind_direction_10m: 180,
  },
  daily: {
    time: dates,
    weather_code: [2, 2, 3, 1, 0, 2, 3],
    temperature_2m_max: [14, 15, 13, 16, 17, 14, 12],
    temperature_2m_min: [8, 9, 7, 8, 10, 9, 6],
    apparent_temperature_max: [13, 14, 12, 15, 16, 13, 11],
    apparent_temperature_min: [7, 8, 6, 7, 9, 8, 5],
    sunrise: dates.map(d => `${d}T08:00`),
    sunset: dates.map(d => `${d}T16:00`),
    precipitation_sum: [0, 0, 1, 0, 0, 0, 2],
    uv_index_max: [1, 1, 1, 2, 2, 1, 1],
  },
  hourly: {
    time: dates,
    temperature_2m: [12, 13, 12, 11, 10, 9, 8],
    apparent_temperature: [10, 11, 10, 9, 8, 7, 6],
    relative_humidity_2m: [65, 64, 66, 67, 68, 70, 72],
    wind_speed_10m: [10, 11, 9, 8, 7, 8, 9],
    wind_direction_10m: [180, 190, 185, 175, 170, 180, 190],
  },
};

async function mockWeatherApis(page: Page) {
  await page.route("**/geocoding-api.open-meteo.com/v1/search*", async route => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ results: [city] }),
    });
  });

  await page.route("**/api.open-meteo.com/v1/forecast*", async route => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(weather),
    });
  });
}

async function addLondon(page: Page) {
  await page.goto("/en/cities");

  await page.getByRole("button", { name: "Add city" }).first().click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  await dialog.getByRole("textbox", { name: "Find a city" }).fill("London");

  const result = dialog.getByRole("button", { name: /London/ });
  await expect(result).toBeVisible();
  await result.click();

  await dialog.getByRole("button", { name: "Add city" }).click();

  await expect(page.getByRole("button", { name: "Remove London" })).toBeVisible();
}

test.describe("Cities interactions", () => {
  test.beforeEach(async ({ page }) => {
    await mockWeatherApis(page);
    await page.goto("/en/cities");
    await page.evaluate(() => localStorage.clear());
  });

  test("can search for and save a city", async ({ page }) => {
    await addLondon(page);

    await expect(page.getByRole("button", { name: "Remove London" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Saved cities" }).getByRole("button", { name: "Add to favorites London" })).toHaveAttribute("aria-pressed", "false");
  });

  test("can add a city to favorites and remove it", async ({ page }) => {
    await addLondon(page);

    const favoriteButton = page.getByRole("region", { name: "Saved cities" }).getByRole("button", { name: "Add to favorites London" });
    await favoriteButton.click();

    await expect(favoriteButton).toHaveAttribute("aria-pressed", "true");

    page.once("dialog", dialog => dialog.accept());
    await page.getByRole("button", { name: "Remove London" }).click();

    await expect(page.getByRole("button", { name: "Remove London" })).toHaveCount(0);
  });

  test("does not save a city when the add dialog is cancelled", async ({ page }) => {
    await page.getByRole("button", { name: "Add city" }).first().click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await dialog.getByRole("button", { name: "Cancel" }).click();

    await expect(dialog).not.toBeVisible();
    await expect(page.getByRole("button", { name: "Remove London" })).toHaveCount(0);
  });
});

