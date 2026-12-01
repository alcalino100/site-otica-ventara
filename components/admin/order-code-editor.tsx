"use client";

import { useState } from "react";
import { Check, Pencil, Shuffle, X } from "lucide-react";
import { suggestCustomCode } from "@/lib/order-code";

/** Código curto de acompanhamento do pedido (o que o cliente digita em /rastreio). */
export function OrderCodeEditor({ orderId, code, onSaved }: { orderId: string; code?: string | null; onSaved: (code: string | null) => void }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(code || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/orders/code", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: orderId, code: value }) });
      const json = await res.json();
      if (!res.ok || json.error) throw new Error(json.error || "Não foi possível salvar.");
      onSaved(json.code ?? null);
      setValue(json.code || "");
      setEditing(false);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  if (!editing) {
    return (
      <div className="mt-1 flex items-center gap-1.5 text-[11px]" data-testid={`order-code-${orderId}`}>
        <span className="text-slate-400">Código p/ cliente:</span>
        {code ? <span className="font-mono font-bold text-emerald-300" data-testid="order-code-value">{code}</span> : <span className="text-slate-500">não definido</span>}
        <button type="button" onClick={() => { setValue(code || ""); setError(null); setEditing(true); }} className="rounded p-1 text-slate-300 hover:bg-white/10" aria-label="Editar código do cliente" data-testid="order-code-edit">
          <Pencil size={12} />
        </button>
      </div>
    );
  }
  return (
    <div className="mt-1 space-y-1" data-testid={`order-code-${orderId}`}>
      <div className="flex items-center gap-1">
        <input
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 9))}
          onKeyDown={(e) => { if (e.key === "Enter") void save(); if (e.key === "Escape") setEditing(false); }}
          placeholder="142301"
          inputMode="text"
          className="w-24 rounded border border-white/20 bg-black/40 px-2 py-1 font-mono text-xs text-white"
          data-testid="order-code-input"
        />
        <button type="button" title="Gerar código" onClick={() => setValue(suggestCustomCode())} className="rounded p-1 text-slate-300 hover:bg-white/10" data-testid="order-code-generate"><Shuffle size={13} /></button>
        <button type="button" disabled={busy} onClick={save} className="rounded bg-emerald-600 p-1 text-white hover:bg-emerald-500 disabled:opacity-50" aria-label="Salvar código" data-testid="order-code-save"><Check size={13} /></button>
        <button type="button" onClick={() => setEditing(false)} className="rounded p-1 text-slate-300 hover:bg-white/10" aria-label="Cancelar"><X size={13} /></button>
      </div>
      {error && <p className="text-[11px] text-red-300" data-testid="order-code-error">{error}</p>}
    </div>
  );
}
