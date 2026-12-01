-- Código curto de acompanhamento definido pelo admin (ex.: 142301) para o cliente consultar em /rastreio.
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS custom_code TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS orders_custom_code_unique ON public.orders (upper(custom_code)) WHERE custom_code IS NOT NULL;
