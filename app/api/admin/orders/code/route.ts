import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/require-admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { normalizeCustomCode } from "@/lib/order-code";

export const dynamic = "force-dynamic";

/** Define (ou limpa) o código curto de acompanhamento de um pedido. */
export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) return auth.response;

  let body: any;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Dados inválidos." }, { status: 400 }); }
  const id = typeof body?.id === "string" ? body.id : "";
  if (!id) return NextResponse.json({ error: "Pedido não informado." }, { status: 400 });

  const raw = typeof body?.code === "string" ? body.code : "";
  const code = normalizeCustomCode(raw);
  if (raw.trim() && !code) {
    return NextResponse.json({ error: "Use de 4 a 9 letras ou números, sem espaços (ex.: 142301)." }, { status: 400 });
  }
  if (!isSupabaseConfigured()) return NextResponse.json({ success: true, code });

  const db = createAdminClient();
  if (code) {
    const { data: clash, error: clashErr } = await db.from("orders").select("id").ilike("custom_code", code).neq("id", id).limit(1);
    if (clashErr && /custom_code/.test(clashErr.message)) {
      return NextResponse.json({ error: "O banco ainda não tem a coluna do código curto. Rode o SQL de atualização." }, { status: 500 });
    }
    if (clash && clash.length) return NextResponse.json({ error: `O código ${code} já está em uso em outro pedido.` }, { status: 409 });
  }
  const { error } = await db.from("orders").update({ custom_code: code, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) {
    const msg = /custom_code/.test(error.message) ? "O banco ainda não tem a coluna do código curto. Rode o SQL de atualização." : "Não foi possível salvar o código.";
    return NextResponse.json({ error: msg }, { status: error.code === "23505" ? 409 : 500 });
  }
  try { revalidatePath("/rastreio"); } catch {}
  return NextResponse.json({ success: true, code });
}
