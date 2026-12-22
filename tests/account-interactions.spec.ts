import { test, expect } from "@playwright/test";

test.describe("Account interactions", () => {
    test("signup form shows required fields", async ({ page }) => {
        await page.goto("/en/account");

        await expect(page.getByRole("heading", { name: "Create your account" })).toBeVisible();

        await expect(page.locator('input[name="name"]')).toHaveAttribute("required", "");
        await expect(page.locator('input[name="email"]')).toHaveAttribute("required", "");
        await expect(page.locator('input[name="password"]')).toHaveAttribute("required", "");
        await expect(page.locator('input[name="confirm"]')).toHaveAttribute("required", "");

        await expect(page.locator('input[name="password"]')).toHaveAttribute("minlength", "12");
    });

    test("password visibility toggle works", async ({ page }) => {
        await page.goto("/en/account");

        const password = page.locator('input[name="password"]');

        await expect(password).toHaveAttribute("type", "password");

        await page.getByRole("button", { name: "Show password" }).click();

        await expect(password).toHaveAttribute("type", "text");
        await expect(page.getByRole("button", { name: "Hide password" })).toBeVisible();

        await page.getByRole("button", { name: "Hide password" }).click();

        await expect(password).toHaveAttribute("type", "password");
    });

    test("signup rejects mismatched passwords", async ({ page }) => {
        let requestSent = false;

        await page.route("**/api/auth/sign-up/email", async route => {
            requestSent = true;
            await route.continue();
        });

        await page.goto("/en/account");

        await page.locator('input[name="name"]').fill("Test User");
        await page.locator('input[name="email"]').fill("test@example.com");
        await page.locator('input[name="password"]').fill("StrongPassword123");
        await page.locator('input[name="confirm"]').fill("DifferentPassword123");

        await page.getByRole("button", { name: "Create account" }).click();

        await expect(page.locator("p[role='alert']")).toHaveText("Passwords don’t match.");
        expect(requestSent).toBe(false);
    });

    test("login displays an error for invalid credentials", async ({ page }) => {
        await page.route("**/api/auth/sign-in/email", async route => {
            await route.fulfill({
                status: 401,
                contentType: "application/json",
                body: JSON.stringify({
                    message: "Invalid email or password",
                    code: "INVALID_EMAIL_OR_PASSWORD"
                })
            });
        });

        await page.goto("/en/account?mode=login");

        await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();

        await page.locator('input[name="email"]').fill("test@example.com");
        await page.locator('input[name="password"]').fill("WrongPassword123");

        await page.getByRole("button", { name: "Sign in" }).click();

        await expect(page.locator("p[role='alert']")).toHaveText(
            "Couldn’t sign in. Check your email and password."
        );
    });
});

