import type { LensFeatureFilter } from "@/lib/lenses-data";

/** Um olho (ou uma distância) da receita; campos como o cliente digita (ex.: "-2,50"). */
export interface RxEye { sph: string; cyl: string; axis: string; dp: string; add?: string }
export interface Prescription { farOD: RxEye; farOE: RxEye; nearOD: RxEye; nearOE: RxEye; addOD: string; addOE: string }

export const emptyEye = (): RxEye => ({ sph: "", cyl: "", axis: "", dp: "", add: "" });
export const emptyPrescription = (): Prescription => ({ farOD: emptyEye(), farOE: emptyEye(), nearOD: emptyEye(), nearOE: emptyEye(), addOD: "", addOE: "" });

/** "-2,50" / "+1.25" / "" -> número; vazio -> null; inválido -> NaN. */
export function parseDiopter(input: string | undefined): number | null {
  const t = (input ?? "").trim().replace(",", ".").replace(/\s/g, "");
  if (t === "" || t === "-" || t === "+") return null;
  if (!/^[+-]?\d{1,2}(\.\d{1,2})?$/.test(t)) return Number.NaN;
  return Number(t);
}

/** Eixo do cilíndrico: inteiro de 0 a 180 (aceita até 3 dígitos); vazio -> null; inválido -> NaN. */
export function parseAxis(input: string | undefined): number | null {
  const t = (input ?? "").trim().replace(/\s/g, "");
  if (t === "") return null;
  if (!/^\d{1,3}$/.test(t)) return Number.NaN;
  return Number(t);
}

/** Alterna o sinal de um grau digitado: "" -> "-", "-2,50" -> "+2,50", "2,50" -> "-2,50". */
export function toggleSign(input: string): string {
  const t = (input ?? "").trim();
  const rest = t.replace(/^[+-]/, "");
  return (t.startsWith("-") ? "+" : "-") + rest;
}

export interface Recommendation {
  ok: boolean;
  errors: string[];
  category: "visao-simples" | "multifocal";
  categoryReason: string;
  /** Índice sugerido (espessura) pelo pior meridiano. */
  suggestedIndex: "1.56" | "1.67" | "1.74";
  indexReason: string;
  worstPower: number;
  notes: string[];
}

const hasAny = (e: RxEye) => [e.sph, e.cyl, e.axis].some((v) => (v ?? "").trim() !== "");

/**
 * Indicação de APOIO (não substitui avaliação nem receita):
 * - Adição (ADD) ou receita de perto diferente da de longe => multifocal; só longe/perto => visão simples.
 * - Espessura pelo pior meridiano (|esférico| e |esférico + cilíndrico|): até 4 => 1.56; 4 a 6 => 1.67; acima de 6 => 1.74.
 */
export function recommendFromPrescription(rx: Prescription): Recommendation {
  const errors: string[] = [];
  const check = (label: string, e: RxEye) => {
    const sph = parseDiopter(e.sph), cyl = parseDiopter(e.cyl), axis = parseAxis(e.axis);
    if (Number.isNaN(sph) || (sph !== null && Math.abs(sph) > 20)) errors.push(`${label}: esférico inválido (use algo como -2,50).`);
    if (Number.isNaN(cyl) || (cyl !== null && Math.abs(cyl) > 10)) errors.push(`${label}: cilíndrico inválido (use algo como -0,75).`);
    if (Number.isNaN(axis) || (axis !== null && (axis < 0 || axis > 180))) errors.push(`${label}: eixo deve ficar entre 0 e 180.`);
    if (cyl !== null && cyl !== 0 && !Number.isNaN(cyl) && (axis === null || Number.isNaN(axis))) errors.push(`${label}: informe o eixo do cilíndrico.`);
  };
  check("Longe O.D.", rx.farOD); check("Longe O.E.", rx.farOE);
  check("Perto O.D.", rx.nearOD); check("Perto O.E.", rx.nearOE);
  for (const [label, v] of [["Adição O.D.", rx.addOD], ["Adição O.E.", rx.addOE]] as const) {
    const a = parseDiopter(v);
    if (Number.isNaN(a) || (a !== null && (a < 0 || a > 4))) errors.push(`${label}: adição inválida (normalmente entre +0,75 e +3,50).`);
  }

  const far = hasAny(rx.farOD) || hasAny(rx.farOE);
  const near = hasAny(rx.nearOD) || hasAny(rx.nearOE);
  const adds = [rx.addOD, rx.addOE].map(parseDiopter).filter((v): v is number => v !== null && !Number.isNaN(v) && v > 0);
  if (!far && !near) errors.push("Preencha pelo menos o grau de um dos olhos.");

  const sphOf = (e: RxEye) => parseDiopter(e.sph);
  const nearDiffers = (a: RxEye, b: RxEye) => hasAny(b) && hasAny(a) && sphOf(a) !== sphOf(b);
  const multifocal = adds.length > 0 || (far && near && (nearDiffers(rx.farOD, rx.nearOD) || nearDiffers(rx.farOE, rx.nearOE)));

  const eyes = (far ? [rx.farOD, rx.farOE] : [rx.nearOD, rx.nearOE]).filter(hasAny);
  let worst = 0;
  for (const e of eyes) {
    const s = parseDiopter(e.sph), c = parseDiopter(e.cyl);
    const sv = Number.isNaN(s) ? 0 : s ?? 0, cv = Number.isNaN(c) ? 0 : c ?? 0;
    worst = Math.max(worst, Math.abs(sv), Math.abs(sv + cv));
  }
  const suggestedIndex = worst > 6 ? "1.74" : worst > 4 ? "1.67" : "1.56";
  const indexReason = worst > 6
    ? "Grau alto: o índice 1.74 deixa a lente bem mais fina e leve."
    : worst > 4
      ? "Grau médio/alto: o índice 1.67 deixa a lente mais fina e leve."
      : "Grau baixo/médio: o índice 1.56 atende bem, com ótimo custo-benefício.";

  const notes: string[] = [];
  if (eyes.some((e) => { const c = parseDiopter(e.cyl); return c !== null && !Number.isNaN(c) && c !== 0; })) notes.push("Sua receita tem astigmatismo (cilíndrico): o técnico confere o eixo e a montagem.");
  if (multifocal) notes.push("Para multifocal, a altura de montagem (medida no seu rosto com a armação) é essencial. O técnico faz isso na loja.");
  if (worst > 6) notes.push("Graus altos pedem conferência técnica da armação e do diâmetro da lente.");

  return {
    ok: errors.length === 0,
    errors,
    category: multifocal ? "multifocal" : "visao-simples",
    categoryReason: multifocal
      ? adds.length ? "Sua receita tem adição (ADD): indicamos lentes multifocais." : "Sua receita tem graus diferentes para longe e perto: indicamos lentes multifocais."
      : far ? "Sua receita é para longe: indicamos lentes de visão simples." : "Sua receita é só para perto: indicamos lentes de visão simples.",
    suggestedIndex,
    indexReason,
    worstPower: Math.round(worst * 100) / 100,
    notes,
  };
}

export function prescriptionSummary(rx: Prescription): string {
  const f = (e: RxEye) => [e.sph && `Esf ${e.sph}`, e.cyl && `Cil ${e.cyl}`, e.axis && `Eixo ${e.axis}`, e.dp && `DP ${e.dp}`].filter(Boolean).join(", ");
  return [["Longe O.D.", rx.farOD], ["Longe O.E.", rx.farOE], ["Perto O.D.", rx.nearOD], ["Perto O.E.", rx.nearOE]]
    .map(([l, e]) => (f(e as RxEye) ? `${l}: ${f(e as RxEye)}` : ""))
    .filter(Boolean)
    .concat(rx.addOD || rx.addOE ? [`Adição (ADD): O.D. ${rx.addOD || "—"} · O.E. ${rx.addOE || "—"}`] : [])
    .join("\n");
}

export type { LensFeatureFilter };

export type SimpleNeed = "longe" | "perto" | "ambos";
export type SimpleSize = "baixo" | "medio" | "alto" | "nao-sei";

export const SIMPLE_NEEDS: Array<{ id: SimpleNeed; title: string; hint: string }> = [
  { id: "longe", title: "Ver de longe", hint: "TV, rua, dirigir, lousa" },
  { id: "perto", title: "Ver de perto", hint: "Leitura, celular, costura" },
  { id: "ambos", title: "De longe e de perto", hint: "Uso o mesmo óculos para tudo (multifocal)" },
];
export const SIMPLE_SIZES: Array<{ id: SimpleSize; title: string; hint: string }> = [
  { id: "baixo", title: "Grau baixo ou médio", hint: "Até 4 graus" },
  { id: "medio", title: "Grau alto", hint: "De 4 a 6 graus" },
  { id: "alto", title: "Grau muito alto", hint: "Acima de 6 graus" },
  { id: "nao-sei", title: "Não sei", hint: "O técnico confere para você" },
];

/** Caminho fácil (sem digitar receita): o que a pessoa precisa e o tamanho aproximado do grau. */
export function recommendSimple(need: SimpleNeed | null, size: SimpleSize | null): Recommendation {
  const errors: string[] = [];
  if (!need) errors.push("Escolha como você precisa enxergar (de longe, de perto ou os dois).");
  if (!size) errors.push("Escolha o tamanho do seu grau (ou \"Não sei\").");
  const multifocal = need === "ambos";
  const suggestedIndex = size === "alto" ? "1.74" : size === "medio" ? "1.67" : "1.56";
  const indexReason = size === "alto"
    ? "Grau muito alto: o índice 1.74 deixa a lente bem mais fina e leve."
    : size === "medio"
      ? "Grau alto: o índice 1.67 deixa a lente mais fina e leve."
      : size === "nao-sei"
        ? "Sem problema: nosso técnico confere seu grau e indica a espessura ideal."
        : "Grau baixo/médio: o índice 1.56 atende bem, com ótimo custo-benefício.";
  const notes: string[] = [];
  if (multifocal) notes.push("Para multifocal, a altura de montagem (medida no seu rosto com a armação) é essencial. O técnico faz isso na loja.");
  return {
    ok: errors.length === 0,
    errors,
    category: multifocal ? "multifocal" : "visao-simples",
    categoryReason: multifocal
      ? "Para enxergar de longe e de perto com o mesmo óculos, indicamos lentes multifocais."
      : need === "perto" ? "Para enxergar de perto, indicamos lentes de visão simples." : "Para enxergar de longe, indicamos lentes de visão simples.",
    suggestedIndex,
    indexReason,
    worstPower: 0,
    notes,
  };
}

export function simpleSummary(need: SimpleNeed | null, size: SimpleSize | null): string {
  const n = SIMPLE_NEEDS.find((x) => x.id === need)?.title ?? "—";
  const s = SIMPLE_SIZES.find((x) => x.id === size);
  return `Preciso enxergar: ${n}.\nTamanho do grau: ${s ? `${s.title} (${s.hint})` : "—"}.`;
}
