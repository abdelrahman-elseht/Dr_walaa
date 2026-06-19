import { expect, type APIRequestContext, type Page, test } from "@playwright/test";

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  expect(overflow).toBe(false);
}

test.describe("public Arabic clinic site", () => {
  test("homepage renders RTL content and booking CTAs", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByRole("heading", { name: /تنفّس أفضل/ })).toBeVisible();
    await expect(page.getByText("د/ ولاء زين العابدين").first()).toBeVisible();
    await expect(page.getByRole("link", { name: /اتصل الآن|احجز الآن/ }).first()).toHaveAttribute("href", /tel:/);
    await expect(page.getByRole("link", { name: /واتساب/ }).first()).toHaveAttribute("href", /wa\.me/);
    await expect(page.getByRole("link", { name: "شاهد جميع الشهادات" })).toHaveAttribute("href", "/certificates");
    await expectNoHorizontalOverflow(page);
  });

  test("mobile navigation opens and exposes primary links", async ({ page }, testInfo) => {
    test.skip(!testInfo.project.name.includes("mobile"), "Mobile-only interaction.");

    await page.goto("/");
    await page.getByRole("button", { name: "فتح القائمة" }).click();

    const mobileNav = page.getByRole("navigation", { name: "التنقل على الهاتف" });
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav.getByRole("link", { name: "الخدمات" })).toBeVisible();
    await expect(mobileNav.getByRole("link", { name: "الشهادات" })).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });

  test("certificates page opens and closes the certificate dialog", async ({ page }) => {
    await page.goto("/certificates");

    await expect(page.getByRole("heading", { name: "معرض الشهادات والاعتمادات" })).toBeVisible();
    await page.locator(".certificate-card").first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("button", { name: "إغلاق" }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await expectNoHorizontalOverflow(page);
  });

  test("service and article listing/detail routes render", async ({ page }) => {
    await page.goto("/services");
    await expect(page.getByRole("heading", { name: /فحوصات تساعد/ })).toBeVisible();
    await page.getByRole("link", { name: "تفاصيل الخدمة" }).first().click();
    await expect(page).toHaveURL(/\/services\/[a-z0-9-]+$/);
    await expect(page.getByRole("main")).toContainText(/الخدمة|التكلفة|الحجز|قياس|جلسات|رسم/);

    await page.goto("/articles");
    await expect(page.getByRole("heading", { name: "تثقيف صحي مبسط" })).toBeVisible();
    await page.getByRole("link", { name: "قراءة المقال" }).first().click();
    await expect(page).toHaveURL(/\/articles\/[a-z0-9-]+$/);
    await expect(page.getByRole("main")).toContainText(/طبي|تنفس|الرئة|الكشف/);
    await expectNoHorizontalOverflow(page);
  });

  test("embedded Studio route responds", async ({ request }) => {
    const response = await request.get("/studio");

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toMatch(/text\/html/);
  });
});

test.describe("revalidation API", () => {
  async function postRevalidate(request: APIRequestContext, secret?: string) {
    return request.post("/api/revalidate", {
      data: { _type: "service", slug: { current: "spirometry" } },
      headers: secret ? { "x-sanity-secret": secret } : undefined
    });
  }

  test("rejects missing or invalid secrets", async ({ request }) => {
    await expect((await postRevalidate(request)).status()).toBe(401);
    await expect((await postRevalidate(request, "wrong-secret")).status()).toBe(401);
  });

  test("accepts the configured Sanity webhook secret", async ({ request }) => {
    const response = await postRevalidate(request, "e2e-secret");
    const payload = (await response.json()) as { ok: boolean; tags: string[]; paths: string[] };

    expect(response.status()).toBe(200);
    expect(payload).toEqual({
      ok: true,
      tags: ["services"],
      paths: ["/", "/services", "/services/spirometry"]
    });
  });
});
