"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Check, MessageCircle } from "lucide-react";
import { emptyPrescription, prescriptionSummary, recommendFromPrescription, recommendSimple, simpleSummary, SIMPLE_NEEDS, SIMPLE_SIZES, type Prescription, type Recommendation, type RxEye, type SimpleNeed, type SimpleSize } from "@/lib/prescription";
import { LENS_FEATURE_FILTERS, type LensFeatureFilter } from "@/lib/lenses-data";

type Row = { key: "farOD" | "farOE" | "nearOD" | "nearOE"; group: "Longe" | "Perto"; eye: "O.D." | "O.E." };
const ROWS: Row[] = [
  { key: "farOD", group: "Longe", eye: "O.D." },
  { key: "farOE", group: "Longe", eye: "O.E." },
  { key: "nearOD", group: "Perto", eye: "O.D." },
  { key: "nearOE", group: "Perto", eye: "O.E." },
];
const GRID = "grid grid-cols-[2rem_repeat(4,minmax(0,1fr))] items-center gap-1.5 sm:grid-cols-[3rem_repeat(4,minmax(0,1fr))] sm:gap-3";
const COLS: Array<{ id: keyof RxEye; label: string; placeholder: string }> = [
  { id: "sph", label: "Esférico", placeholder: "-2,50" },
  { id: "cyl", label: "Cilíndrico", placeholder: "-0,75" },
  { id: "axis", label: "Eixo", placeholder: "90" },
  { id: "dp", label: "D.P.", placeholder: "32" },
];
const FEATURES = LENS_FEATURE_FILTERS.filter((f) => f.id !== "sem-tratamento");

const cleanInput = (v: string) => v.replace(/[^\d+\-.,]/g, "").slice(0, 6);
/** O teclado numérico do celular não tem "−": esférico e cilíndrico ganham um botão de sinal (+/−). */
const SIGNED: ReadonlyArray<keyof RxEye> = ["sph", "cyl"];
const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Formulário de prescrição: indica o tipo de lente (e a espessura) e filtra a lista logo abaixo. */
export function PrescriptionFinder({
  whatsappNumber,
  onApply,
  onViewLenses,
}: {
  whatsappNumber: string;
  onApply: (r: { category: "visao-simples" | "multifocal"; features: LensFeatureFilter[] }) => void;
  /** Leva a pessoa até a lista de lentes indicadas (botão no aviso verde). */
  onViewLenses?: () => void;
}) {
  const [rx, setRx] = useState<Prescription>(emptyPrescription());
  const [features, setFeatures] = useState<LensFeatureFilter[]>([]);
  const [mode, setMode] = useState<"simples" | "receita">("simples");
  const [need, setNeed] = useState<SimpleNeed | null>(null);
  const [size, setSize] = useState<SimpleSize | null>(null);
  const [result, setResult] = useState<Recommendation | null>(null);
  const resultRef = useRef<HTMLDivElement | HTMLUListElement | null>(null);

  // Após calcular, o aviso (verde ou de erro) fica visível: no celular o teclado cobria a tela.
  useEffect(() => {
    if (result) resultRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
  }, [result]);

  const set = (row: "farOD" | "farOE" | "nearOD" | "nearOE", col: keyof RxEye, v: string) => setRx((p) => ({ ...p, [row]: { ...p[row], [col]: cleanInput(v) } }));
  const setAdd = (k: "addOD" | "addOE", v: string) => setRx((p) => ({ ...p, [k]: cleanInput(v) }));
  const pickSign = (row: "farOD" | "farOE" | "nearOD" | "nearOE", col: keyof RxEye, sg: "+" | "-") => setRx((p) => ({ ...p, [row]: { ...p[row], [col]: sg + (p[row][col] ?? "").trim().replace(/^[+-]/, "") } }));
  const toggle = (id: LensFeatureFilter) => setFeatures((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    (document.activeElement as HTMLElement | null)?.blur?.(); // fecha o teclado do celular
    const r = mode === "simples" ? recommendSimple(need, size) : recommendFromPrescription(rx);
    setResult(r);
    if (r.ok) onApply({ category: r.category, features });
  };

  const wa = result?.ok
    ? `https://wa.me/${whatsappNumber || "5518996155748"}?text=${encodeURIComponent(
        `Olá! Usei o site e gostaria de ajuda para escolher a lente.\n\n${mode === "simples" ? simpleSummary(need, size) : prescriptionSummary(rx)}\n\nIndicação do site: ${result.category === "multifocal" ? "multifocal" : "visão simples"}, índice ${result.suggestedIndex}.${features.length ? `\nRecursos desejados: ${features.map((f) => LENS_FEATURE_FILTERS.find((x) => x.id === f)?.label).join(", ")}.` : ""}`
      )}`
    : "";

  const input = "w-full min-w-0 rounded-lg border border-slate-200 bg-white px-1 py-1.5 text-center text-xs sm:rounded-xl sm:px-2 sm:py-2 sm:text-sm text-slate-900 placeholder:text-slate-300 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200";

  return (
    <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-8" data-testid="prescription-finder" aria-label="Qual é o seu grau? Prescrição de lentes">
      <div className="text-center">
        <h3 className="text-xl font-light text-slate-900 sm:text-4xl" data-testid="rx-title"><span className="font-bold">Qual é o seu grau?</span></h3>
        <p className="mt-1 text-xs text-slate-500 sm:mt-2 sm:text-base" data-testid="rx-subtitle">Informe sua dioptria (o seu grau) para indicarmos as melhores lentes para você. É rapidinho: são só 3 passos.</p>
        <div className="mx-auto mt-3 h-0.5 w-16 bg-slate-900" />
      </div>

      {mode === "simples" ? (
        <div className="mt-5 space-y-5" data-testid="rx-simple">
          <div>
            <p className="text-sm font-bold text-slate-900 sm:text-lg"><span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs text-white">1</span>Como você precisa enxergar?</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {SIMPLE_NEEDS.map((o) => (
                <button key={o.id} type="button" aria-pressed={need === o.id} onClick={() => setNeed(o.id)} data-testid={`rx-need-${o.id}`} className={`rounded-xl border p-3 text-left transition-colors ${need === o.id ? "border-amber-400 bg-amber-50 ring-2 ring-amber-200" : "border-slate-200 hover:border-amber-300"}`}>
                  <span className="block text-sm font-bold text-slate-900 sm:text-base">{o.title}</span>
                  <span className="block text-xs text-slate-500">{o.hint}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 sm:text-lg"><span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs text-white">2</span>Qual o tamanho do seu grau?</p>
            <p className="text-xs text-slate-500">É o número da sua receita, ex.: -2,50. Se não souber, toque em &quot;Não sei&quot;.</p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SIMPLE_SIZES.map((o) => (
                <button key={o.id} type="button" aria-pressed={size === o.id} onClick={() => setSize(o.id)} data-testid={`rx-size-${o.id}`} className={`rounded-xl border p-3 text-left transition-colors ${size === o.id ? "border-amber-400 bg-amber-50 ring-2 ring-amber-200" : "border-slate-200 hover:border-amber-300"}`}>
                  <span className="block text-sm font-bold text-slate-900">{o.title}</span>
                  <span className="block text-xs text-slate-500">{o.hint}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 text-center" data-testid="rx-receita-cta">
            <p className="text-sm font-bold text-slate-900">Tem a receita em mãos?</p>
            <button type="button" onClick={() => { setMode("receita"); setResult(null); }} className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-slate-950 shadow-lg shadow-amber-300/50 transition-all hover:bg-amber-300 active:scale-95 motion-safe:animate-pulse sm:w-auto" data-testid="rx-mode-receita">
              Digitar minha receita
            </button>
            <p className="mt-2 text-xs text-slate-600">Mais preciso: indicamos a lente e a espessura exatas para o seu grau.</p>
          </div>
        </div>
      ) : (
        <>
          <p className="mt-4 text-center text-xs text-slate-500">
            <button type="button" onClick={() => { setMode("simples"); setResult(null); }} className="font-semibold text-slate-900 underline" data-testid="rx-mode-simples">← Voltar para o jeito fácil</button>
          </p>
      <div className="mt-5 rounded-2xl border border-slate-200 p-2 sm:p-4" data-testid="rx-table">
        <div className={`${GRID} pb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-700 sm:text-xs`}>
          <span />
          {COLS.map((c) => <span key={c.id} className="text-center">{c.label}</span>)}
        </div>
        {(["Longe", "Perto"] as const).map((group) => (
          <div key={group} className="border-t border-slate-100 pt-1.5 first:border-t-0">
            <p className="px-1 text-xs font-extrabold uppercase tracking-wider text-slate-900 sm:text-sm">{group}</p>
            {ROWS.filter((r) => r.group === group).map((r) => (
              <div key={r.key} className={`${GRID} py-1`}>
                <span className="text-xs font-bold text-slate-800 sm:text-sm">{r.eye}</span>
                {COLS.map((c) => {
                  const signed = SIGNED.includes(c.id);
                  const value = rx[r.key][c.id] ?? "";
                  return (
                    <div key={c.id} className="relative min-w-0">
                      {signed && (
                        <div className="mb-1 grid grid-cols-2 gap-0.5" role="group" aria-label={`Sinal: ${r.group} ${r.eye} ${c.label}`}>
                          {(["+", "-"] as const).map((sg) => {
                            const on = value.trim().startsWith(sg);
                            return (
                              <button
                                key={sg}
                                type="button"
                                aria-pressed={on}
                                onClick={() => pickSign(r.key, c.id, sg)}
                                data-testid={`rx-${r.key}-${c.id}-${sg === "+" ? "plus" : "minus"}`}
                                className={`rounded-md border py-0.5 text-sm font-extrabold leading-none transition-colors sm:py-1 sm:text-base ${on ? "border-amber-400 bg-amber-400 text-slate-950" : "border-slate-200 bg-white text-slate-500"}`}
                              >
                                {sg === "+" ? "+" : "−"}
                              </button>
                            );
                          })}
                        </div>
                      )}
                      <input
                        value={value}
                        onChange={(e) => set(r.key, c.id, e.target.value)}
                        inputMode="decimal"
                        placeholder={c.placeholder}
                        aria-label={`${r.group} ${r.eye} ${c.label}`}
                        data-testid={`rx-${r.key}-${c.id}`}
                        className={input}
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ))}

        <div className="mt-1 border-t border-slate-100 pt-1.5" data-testid="rx-add">
          <p className="px-1 text-xs font-extrabold uppercase tracking-wider text-slate-900 sm:text-sm">Adição (ADD)</p>
          <div className="grid grid-cols-2 gap-2 py-1">
            {([["addOD", "O.D."], ["addOE", "O.E."]] as const).map(([k, eye]) => (
              <label key={k} className="flex items-center gap-2 text-xs font-bold text-slate-800 sm:text-sm">
                {eye}
                <input value={rx[k]} onChange={(e) => setAdd(k, e.target.value)} inputMode="decimal" placeholder="+2,00" aria-label={`Adição ${eye}`} data-testid={`rx-${k}`} className={input} />
              </label>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-slate-500">Receita de multifocal costuma trazer só a adição (ADD): preencha-a no campo próprio. Use vírgula ou ponto (ex.: -2,50). Em Esférico e Cilíndrico, toque em <b>+</b> ou <b>−</b> acima do campo, igual ao que está escrito na sua receita, e digite só o número.</p>

        </>
      )}

      <div className="mt-4 sm:mt-6">
        <p className="text-sm font-bold text-slate-900 sm:text-lg">{mode === "simples" && <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs text-white">3</span>}Escolha os recursos da sua lente:</p>
        <p className="text-xs text-slate-500 sm:text-sm">Mais conforto e proteção para o seu dia a dia.</p>
        <div className="mt-2 grid gap-2 sm:mt-3 sm:grid-cols-3 sm:gap-3">
          {FEATURES.map((f) => {
            const on = features.includes(f.id);
            const sub = f.id === "filtro-azul" ? "Reduz a luz azul de telas e dispositivos eletrônicos." : f.id === "antirreflexo" ? "Diminui reflexos e melhora a nitidez." : "Escurece automaticamente com a luz.";
            return (
              <label key={f.id} className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-2.5 transition-colors sm:gap-3 sm:rounded-2xl sm:p-3 ${on ? "border-amber-400 bg-amber-50" : "border-slate-200 hover:border-amber-300"}`}>
                <input type="checkbox" checked={on} onChange={() => toggle(f.id)} className="mt-1 h-5 w-5 accent-amber-500" data-testid={`rx-feature-${f.id}`} />
                <span><span className="block text-sm font-bold text-slate-900">{f.label}</span><span className="block text-xs text-slate-500">{sub}</span></span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <button type="submit" data-testid="rx-submit" className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-8 py-3 text-sm font-extrabold uppercase tracking-wide text-slate-950 shadow-md transition-all hover:bg-amber-300 active:scale-95">
          Ver lentes indicadas <ArrowDown size={16} />
        </button>
      </div>

      {result && !result.ok && (
        <ul ref={resultRef as React.RefObject<HTMLUListElement>} role="alert" data-testid="rx-errors" className="mt-4 space-y-1 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {result.errors.map((m) => <li key={m}>{m}</li>)}
        </ul>
      )}
      {result?.ok && (
        <div ref={resultRef as React.RefObject<HTMLDivElement>} role="status" data-testid="rx-result" className="mt-4 space-y-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-slate-800">
          <p className="flex items-start gap-2 font-semibold"><Check size={16} className="mt-0.5 shrink-0 text-emerald-600" />{result.categoryReason}</p>
          <p data-testid="rx-index"><b>Espessura sugerida: índice {result.suggestedIndex}.</b> {result.indexReason}{" "}
            {result.suggestedIndex !== "1.56" && <a href="/zentara#comprar" className="font-semibold text-violet-700 underline">Conheça as Zentara {result.suggestedIndex}</a>}
          </p>
          {result.notes.map((n) => <p key={n} className="text-xs text-slate-600">• {n}</p>)}
          <p className="text-xs text-slate-500">Mostramos abaixo as lentes indicadas. Esta é uma orientação inicial e não substitui a avaliação do nosso técnico nem a receita do oftalmologista.</p>
          <p className="font-semibold text-emerald-800" data-testid="rx-scroll-hint">Role para baixo para ver as lentes indicadas para você.</p>
          <p className="rounded-xl bg-white/70 p-3 text-slate-800" data-testid="rx-tecnico">Quer ter certeza? Converse com o técnico óptico responsável da loja e mande sua receita para ele: ele confere tudo com você e indica a lente ideal.</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            {onViewLenses && (
              <button type="button" onClick={onViewLenses} data-testid="rx-view-lenses" className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-slate-950 transition-all hover:bg-amber-300 active:scale-95">
                Ver as lentes indicadas <ArrowDown size={14} />
              </button>
            )}
            <a href={wa} target="_blank" rel="noopener noreferrer" data-testid="rx-whatsapp" className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-emerald-500">
              <MessageCircle size={14} /> Falar com o técnico e enviar a receita
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
