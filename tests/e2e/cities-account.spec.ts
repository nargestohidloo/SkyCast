import { expect, test, type Page } from "@playwright/test";

const dates = Array.from({ length: 7 }, (_, index) => {
  const date = new Date();
  date.setDate(date.getDate() + index);
  return date.toISOString().slice(0, 10);
});

const weather = {
  latitude: 51.5072,
  longitude: -0.1276,
  generationtime_ms: 0.1,
  utc_offset_seconds: 0,
  timezone: "Europe/London",
  timezone_abbreviation: "GMT",
  elevation: 11,
  current_units: {},
  current: {
    time: "2026-12-22T12:00",
    interval: 900,
    temperature_2m: 12,
    relative_humidity_2m: 70,
    apparent_temperature: 10,
    is_day: 1,
    weather_code: 2,
    wind_speed_10m: 14,
    wind_direction_10m: 220,
  },
  daily_units: {},
  daily: {
    time: dates,
    weather_code: [2, 1, 3, 2, 0, 1, 2],
    temperature_2m_max: [14, 15, 13, 16, 17, 14, 12],
    temperature_2m_min: [7, 8, 6, 9, 10, 7, 5],
    apparent_temperature_max: [13, 14, 12, 15, 16, 13, 11],
    apparent_temperature_min: [6, 7, 5, 8, 9, 6, 4],
    sunrise: dates.map(date => `${date}T07:30`),
    sunset: dates.map(date => `${date}T16:00`),
    precipitation_sum: [0.2, 1, 0, 2, 0, 0.5, 0],
    uv_index_max: [1, 2, 1, 2, 3, 2, 1],
  },
  hourly_units: {},
  hourly: {
    time: dates.flatMap(date => [`${date}T12:00`, `${date}T13:00`]),
    temperature_2m: Array(14).fill(12),
    apparent_temperature: Array(14).fill(10),
    relative_humidity_2m: Array(14).fill(70),
    wind_speed_10m: Array(14).fill(14),
    wind_direction_10m: Array(14).fill(220),
  },
};

async function mockWeatherApis(page: Page) {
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
}

async function addLondon(page: Page) {
  await page.goto("/en/cities");
  await page.getByRole("button", { name: "Add city", exact: true }).click();

  const dialog = page.getByRole("dialog");
  await dialog.getByRole("textbox", { name: "Find a city" }).fill("London");
  const london = dialog.getByRole("button", { name: /London.*United Kingdom/ });
  await expect(london).toBeVisible();
  await london.click();
  await dialog.getByRole("button", { name: "Add city", exact: true }).click();

  const saved = page.getByRole("region", { name: "Saved cities" });
  await expect(saved.getByRole("button", { name: /Add to favorites London/ })).toBeVisible();
  return saved;
}

test.describe("Cities and account interactions", () => {
  test("can search for and save a city", async ({ page }) => {
    await mockWeatherApis(page);
    const saved = await addLondon(page);

    await expect(saved.getByRole("button", { name: /Add to favorites London/ })).toHaveAttribute("aria-pressed", "false");
    await expect(saved.getByRole("link", { name: "See more" })).toBeVisible();
  });

  test("can add a saved city to favorites and remove it", async ({ page }) => {
    await mockWeatherApis(page);
    const saved = await addLondon(page);

    const favorite = saved.getByRole("button", { name: /Add to favorites London/ });
    await favorite.click();
    await expect(favorite).toHaveAttribute("aria-pressed", "true");

    let confirmationMessage = "";
    page.once("dialog", async dialog => {
      confirmationMessage = dialog.message();
      await dialog.accept();
    });
    await saved.getByRole("button", { name: "Remove London", exact: true }).click();
    expect(confirmationMessage).toContain("London");
    await expect(saved.getByRole("button", { name: /London/ })).toHaveCount(0);
  });

  test("cancelling the add-city dialog does not save a city", async ({ page }) => {
    await mockWeatherApis(page);
    await page.goto("/en/cities");
    await page.getByRole("button", { name: "Add city", exact: true }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Cancel", exact: true }).click();

    await expect(dialog).not.toBeVisible();
    await expect(page.getByRole("region", { name: "Saved cities" })).toHaveCount(0);
  });

  test("signup form exposes required fields and password visibility", async ({ page }) => {
    await page.route("**/api/auth/**", route =>
      route.fulfill({ status: 200, contentType: "application/json", body: "null" })
    );
    await page.goto("/en/account");

    await expect(page.locator('input[name="name"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toHaveAttribute("required", "");
    const password = page.locator('input[name="password"]');
    await expect(password).toHaveAttribute("type", "password");

    await page.getByRole("button", { name: "Show password" }).click();
    await expect(password).toHaveAttribute("type", "text");
    await page.getByRole("button", { name: "Hide password" }).click();
    await expect(password).toHaveAttribute("type", "password");
  });

  test("signup rejects mismatched passwords without sending a request", async ({ page }) => {
    let signupRequests = 0;
    await page.route("**/api/auth/**", route =>
      route.fulfill({ status: 200, contentType: "application/json", body: "null" })
    );
    await page.route("**/api/auth/sign-up/email", route => {
      signupRequests += 1;
      return route.fulfill({ status: 500, contentType: "application/json", body: "{}" });
    });
    await page.goto("/en/account");

    await page.locator('input[name="name"]').fill("Test User");
    await page.locator('input[name="email"]').fill("test@example.com");
    await page.locator('input[name="password"]').fill("StrongPassword123!");
    await page.locator('input[name="confirm"]').fill("DifferentPassword123!");
    await page.getByRole("button", { name: "Create account", exact: true }).click();

    await expect(page.locator('p[role="alert"]')).toBeVisible();
    expect(signupRequests).toBe(0);
  });

  test("login shows an error when credentials are rejected", async ({ page }) => {
    await page.route("**/api/auth/**", route =>
      route.fulfill({ status: 200, contentType: "application/json", body: "null" })
    );
    await page.route("**/api/auth/sign-in/email", route =>
      route.fulfill({ status: 401, contentType: "application/json", body: JSON.stringify({ message: "Invalid credentials" }) })
    );
    await page.goto("/en/account?mode=login");

    await page.locator('input[name="email"]').fill("wrong@example.com");
    await page.locator('input[name="password"]').fill("WrongPassword123!");
    await page.getByRole("button", { name: "Sign in", exact: true }).click();

    await expect(page.locator('p[role="alert"]')).toBeVisible();
  });
});
