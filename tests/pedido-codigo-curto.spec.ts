import { test, expect } from "@playwright/test";
import { normalizeCustomCode, suggestCustomCode } from "../lib/order-code";

const consent = () => localStorage.setItem("ventara_cookie_consent", JSON.stringify({ necessary: true, analytics: false, marketing: false }));
const bypass = { "x-playwright-bypass-token": process.env.PLAYWRIGHT_BYPASS_TOKEN || "ventara-playwright-local-bypass-token" };

test("normalizeCustomCode: aceita 4-9 letras/números e padroniza em maiúsculas", () => {
  expect(normalizeCustomCode(" 142301 ")).toBe("142301");
  expect(normalizeCustomCode("ab12")).toBe("AB12");
  expect(normalizeCustomCode("123")).toBeNull();
  expect(normalizeCustomCode("12 34 56")).toBeNull();
  expect(normalizeCustomCode("VEN-2611-ABC")).toBeNull();
  expect(normalizeCustomCode("1234567890")).toBeNull();
  expect(suggestCustomCode()).toMatch(/^\d{6}$/);
});

test("API do código exige admin e rejeita formato inválido", async ({ request }) => {
  const sem = await request.post("/api/admin/orders/code", { headers: { "x-playwright-bypass-token": "" }, data: { id: "x", code: "142301" } });
  expect([401, 403]).toContain(sem.status());
  const ruim = await request.post("/api/admin/orders/code", { headers: bypass, data: { id: "x", code: "1 2" } });
  expect(ruim.status()).toBe(400);
  const semId = await request.post("/api/admin/orders/code", { headers: bypass, data: { code: "142301" } });
  expect(semId.status()).toBe(400);
});

test("rastreio: texto orienta a usar o código enviado no WhatsApp", async ({ page }) => {
  await page.addInitScript(consent);
  await page.goto("/rastreio");
  await expect(page.getByPlaceholder("Digite o código do seu pedido (ex: 142301)")).toBeVisible();
});

test("admin de pedidos mostra o editor de código curto", async ({ page }) => {
  await page.addInitScript(consent);
  await page.goto("/admin/pedidos", { waitUntil: "domcontentloaded" });
  const ed = page.locator("[data-testid^='order-code-']").first();
  await expect(ed).toBeVisible({ timeout: 15000 });
  await page.getByTestId("order-code-edit").first().click();
  await page.getByTestId("order-code-generate").click();
  await expect(page.getByTestId("order-code-input")).toHaveValue(/^\d{6}$/);
});
