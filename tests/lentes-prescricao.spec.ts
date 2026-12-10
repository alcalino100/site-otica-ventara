import { test, expect } from "@playwright/test";
import { emptyPrescription, parseDiopter, recommendFromPrescription } from "../lib/prescription";

const consent = () => localStorage.setItem("ventara_cookie_consent", JSON.stringify({ necessary: true, analytics: false, marketing: false }));

test("parseDiopter aceita vírgula/ponto e rejeita lixo", () => {
  expect(parseDiopter("-2,50")).toBe(-2.5);
  expect(parseDiopter("+1.25")).toBe(1.25);
  expect(parseDiopter("")).toBeNull();
  expect(Number.isNaN(parseDiopter("abc"))).toBe(true);
});

test("regras: longe só = visão simples; ADD = multifocal; espessura por grau", () => {
  const a = emptyPrescription(); a.farOD.sph = "-1,50"; a.farOE.sph = "-1,00";
  let r = recommendFromPrescription(a);
  expect(r.ok).toBe(true); expect(r.category).toBe("visao-simples"); expect(r.suggestedIndex).toBe("1.56");

  const b = emptyPrescription(); b.farOD.sph = "-1,00"; b.addOD = "+2,00";
  r = recommendFromPrescription(b);
  expect(r.category).toBe("multifocal");

  const c = emptyPrescription(); c.farOD.sph = "-5,00"; c.farOE.sph = "-4,50";
  expect(recommendFromPrescription(c).suggestedIndex).toBe("1.67");

  const d = emptyPrescription(); d.farOD.sph = "-4,00"; d.farOD.cyl = "-3,00"; d.farOD.axis = "90";
  expect(recommendFromPrescription(d).suggestedIndex).toBe("1.74"); // pior meridiano -7
  expect(recommendFromPrescription(d).worstPower).toBe(7);
});

test("validações: vazio, eixo ausente com cilíndrico, valores absurdos", () => {
  expect(recommendFromPrescription(emptyPrescription()).ok).toBe(false);
  const a = emptyPrescription(); a.farOD.sph = "-1"; a.farOD.cyl = "-1";
  expect(recommendFromPrescription(a).errors.join(" ")).toContain("eixo");
  const b = emptyPrescription(); b.farOD.sph = "99";
  expect(recommendFromPrescription(b).ok).toBe(false);
});

test("home: preencher o grau indica multifocal, filtra a lista e abre o WhatsApp com a receita", async ({ page }) => {
  await page.addInitScript(consent);
  await page.goto("/");
  const form = page.getByTestId("prescription-finder");
  await form.scrollIntoViewIfNeeded();
  // clica de novo até a hidratação terminar
  await expect(async () => {
    await page.getByTestId("rx-submit").click();
    await expect(page.getByTestId("rx-errors")).toBeVisible({ timeout: 1500 });
  }).toPass({ timeout: 20000 });

  await page.getByTestId("rx-farOD-sph").fill("-1,00");
  await page.getByTestId("rx-addOD").fill("+2,00");
  await page.getByTestId("rx-feature-antirreflexo").check();
  await page.getByTestId("rx-submit").click();
  await expect(page.getByTestId("rx-result")).toContainText("multifocais");
  await expect(page.getByTestId("rx-index")).toContainText("1.56");
  await expect(page.getByTestId("home-lens-type-switch").getByRole("button", { name: /Multifocal/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("home-lens-feature-filters").getByRole("button", { name: "Antirreflexo" })).toHaveAttribute("aria-pressed", "true");
  const href = decodeURIComponent((await page.getByTestId("rx-whatsapp").getAttribute("href"))!);
  expect(href).toContain("Adição (ADD): O.D. +2,00");
  expect(href).toContain("multifocal");
});

test("título pergunta o grau e explica a dioptria", async ({ page }) => {
  await page.addInitScript(consent);
  await page.goto("/");
  await expect(page.getByTestId("rx-title")).toHaveText("Qual é o seu grau?");
  await expect(page.getByTestId("rx-subtitle")).toContainText("dioptria");
});
