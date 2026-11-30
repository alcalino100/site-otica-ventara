import { test, expect } from "@playwright/test";
import { DEFAULT_LENSES, getLensFeatures, lensMatchesFeatures, type AdminLensItem } from "../lib/lenses-data";

const base = (DEFAULT_LENSES[0] as AdminLensItem);

test("sem marcação manual, continua deduzindo pelo texto", () => {
  const l = { ...base, name: "Lente X", treatment: "Filtro Luz Azul + Antirreflexo", features: [] } as AdminLensItem;
  expect(getLensFeatures(l).has("filtro-azul")).toBe(true);
});

test("marcação manual do admin vale no lugar do texto", () => {
  const l = { ...base, name: "Lente X", treatment: "Filtro Luz Azul + Antirreflexo", features: [], featureFilters: ["antirreflexo"] } as AdminLensItem;
  expect(getLensFeatures(l).has("filtro-azul")).toBe(false);
  expect(lensMatchesFeatures(l, ["filtro-azul"])).toBe(false);
  expect(lensMatchesFeatures(l, ["antirreflexo"])).toBe(true);
  const sem = { ...l, treatment: "Filtro Azul", featureFilters: ["filtro-azul"] } as AdminLensItem;
  expect(lensMatchesFeatures(sem, ["filtro-azul"])).toBe(true);
});

test("lente marcada sem nenhum recurso vira 'Sem tratamento'", () => {
  const l = { ...base, treatment: "Filtro Azul", featureFilters: [] } as AdminLensItem;
  const f = getLensFeatures(l);
  expect([...f]).toEqual(["sem-tratamento"]);
  expect(lensMatchesFeatures(l, ["sem-tratamento"])).toBe(true);
});
