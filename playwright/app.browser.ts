import { test, expect } from "@playwright/test";

test.describe("Yayasan Cahaya Ilmu Nusantara Browser E2E", () => {
  test("homepage renders main heading, donation CTA, and health endpoint", async ({
    page,
    request,
  }) => {
    const healthRes = await request.get("/api/health");
    expect(healthRes.ok()).toBe(true);
    const healthJson = await healthRes.json();
    expect(["ok", "degraded"]).toContain(healthJson.status);

    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Donasi Sekarang|Donate Now/i }).first()
    ).toBeVisible();
  });

  test("404 fallback page renders cleanly for unknown routes", async ({
    page,
  }) => {
    const response = await page.goto("/route-does-not-exist-404");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('a[href="/"]')).toBeVisible();
  });

  test("donation page renders interactive donation form", async ({ page }) => {
    await page.goto("/donasi");
    await expect(page.locator("h1")).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Konfirmasi Donasi|Confirm Donation/i })
    ).toBeVisible();
  });
});
