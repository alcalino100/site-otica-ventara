import { test, expect } from "@playwright/test";
import { emptyPrescription, parseAxis, parseDiopter, recommendFromPrescription, recommendSimple, toggleSign } from "../lib/prescription";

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
  await expect(async () => {
    await page.getByTestId("rx-mode-receita").click();
    await expect(page.getByTestId("rx-table")).toBeVisible({ timeout: 1500 });
  }).toPass({ timeout: 20000 });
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

test("eixo aceita 0 a 180 (inclusive 140, 3 dígitos) e rejeita fora da faixa", () => {
  expect(parseAxis("140")).toBe(140);
  expect(parseAxis("")).toBeNull();
  expect(Number.isNaN(parseAxis("1,5"))).toBe(true);
  const ok = emptyPrescription(); ok.farOD.sph = "-2,50"; ok.farOD.cyl = "-0,75"; ok.farOD.axis = "140";
  expect(recommendFromPrescription(ok).ok).toBe(true);
  for (const axis of ["0", "180"]) { const r = emptyPrescription(); r.farOD.sph = "-1"; r.farOD.cyl = "-1"; r.farOD.axis = axis; expect(recommendFromPrescription(r).ok).toBe(true); }
  const bad = emptyPrescription(); bad.farOD.sph = "-1"; bad.farOD.cyl = "-1"; bad.farOD.axis = "181";
  expect(recommendFromPrescription(bad).errors.join(" ")).toContain("eixo deve ficar entre 0 e 180");
});

test("toggleSign alterna entre negativo e positivo", () => {
  expect(toggleSign("")).toBe("-");
  expect(toggleSign("-")).toBe("+");
  expect(toggleSign("2,50")).toBe("-2,50");
  expect(toggleSign("-2,50")).toBe("+2,50");
  expect(toggleSign("+2,50")).toBe("-2,50");
});

test("celular: botões +/− escolhem o sinal e, após calcular, o aviso orienta ver as lentes abaixo", async ({ page }) => {
  await page.addInitScript(consent);
  await page.goto("/");
  await page.getByTestId("prescription-finder").scrollIntoViewIfNeeded();
  // espera a hidratação (o envio vazio só mostra erro depois que o React assumiu a página)
  await expect(async () => {
    await page.getByTestId("rx-submit").click();
    await expect(page.getByTestId("rx-errors")).toBeVisible({ timeout: 1500 });
  }).toPass({ timeout: 20000 });
  await page.getByTestId("rx-mode-receita").click();
  const field = page.getByTestId("rx-farOD-sph");
  await field.fill("2,50");
  await page.getByTestId("rx-farOD-sph-minus").click();
  await expect(field).toHaveValue("-2,50");
  await expect(page.getByTestId("rx-farOD-sph-minus")).toHaveAttribute("aria-pressed", "true");
  await page.getByTestId("rx-farOD-sph-plus").click();
  await expect(field).toHaveValue("+2,50");
  await page.getByTestId("rx-farOD-sph-minus").click();
  await page.getByTestId("rx-farOD-cyl").fill("0,75");
  await page.getByTestId("rx-farOD-cyl-minus").click();
  await page.getByTestId("rx-farOD-axis").fill("140");
  await page.getByTestId("rx-submit").click();
  await expect(page.getByTestId("rx-errors")).toHaveCount(0);
  await expect(page.getByTestId("rx-scroll-hint")).toContainText("Role para baixo");
  await expect(page.getByTestId("rx-view-lenses")).toBeVisible();
});

test("caminho fácil: 3 passos sem digitar receita", () => {
  expect(recommendSimple(null, null).ok).toBe(false);
  const a = recommendSimple("ambos", "nao-sei");
  expect(a.ok).toBe(true); expect(a.category).toBe("multifocal"); expect(a.suggestedIndex).toBe("1.56");
  expect(recommendSimple("longe", "medio").suggestedIndex).toBe("1.67");
  expect(recommendSimple("perto", "alto").suggestedIndex).toBe("1.74");
  expect(recommendSimple("longe", "baixo").category).toBe("visao-simples");
});

test("home: jeito fácil (botões) indica multifocal e filtra a lista", async ({ page }) => {
  await page.addInitScript(consent);
  await page.goto("/");
  await page.getByTestId("prescription-finder").scrollIntoViewIfNeeded();
  await expect(async () => {
    await page.getByTestId("rx-submit").click();
    await expect(page.getByTestId("rx-errors")).toBeVisible({ timeout: 1500 });
  }).toPass({ timeout: 20000 });
  await page.getByTestId("rx-need-ambos").click();
  await page.getByTestId("rx-size-nao-sei").click();
  await page.getByTestId("rx-feature-filtro-azul").check();
  await page.getByTestId("rx-submit").click();
  await expect(page.getByTestId("rx-result")).toContainText("multifocais");
  await expect(page.getByTestId("home-lens-type-switch").getByRole("button", { name: /Multifocal/ })).toHaveAttribute("aria-pressed", "true");
  const href = decodeURIComponent((await page.getByTestId("rx-whatsapp").getAttribute("href"))!);
  expect(href).toContain("De longe e de perto");
});

test("/lentes: formulário do grau também aparece e filtra a lista da página", async ({ page }) => {
  await page.addInitScript(consent);
  await page.goto("/lentes");
  await page.getByTestId("prescription-finder").scrollIntoViewIfNeeded();
  await expect(async () => {
    await page.getByTestId("rx-submit").click();
    await expect(page.getByTestId("rx-errors")).toBeVisible({ timeout: 1500 });
  }).toPass({ timeout: 20000 });
  await page.getByTestId("rx-need-ambos").click();
  await page.getByTestId("rx-size-nao-sei").click();
  await page.getByTestId("rx-submit").click();
  await expect(page.getByTestId("rx-result")).toContainText("multifocais");
  await expect(page.getByTestId("lens-type-switch").getByRole("button", { name: /Multifocal/ })).toHaveAttribute("aria-pressed", "true");
});
