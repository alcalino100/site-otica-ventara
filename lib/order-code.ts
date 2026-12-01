/** Código curto de acompanhamento: 4 a 9 letras/números (ex.: 142301). Vazio ou inválido => null. */
export function normalizeCustomCode(input: string): string | null {
  const t = (input || "").trim().toUpperCase();
  return /^[A-Z0-9]{4,9}$/.test(t) ? t : null;
}

/** Sugere um código numérico de 6 dígitos (o admin ainda confere se já existe). */
export function suggestCustomCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}
