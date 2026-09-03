CREATE TABLE public.website_orders (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT,
  email TEXT,
  project TEXT,
  template TEXT,
  speed TEXT,
  eta TEXT,
  message TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'crypto_site_offer',
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

GRANT ALL ON public.website_orders TO service_role;

ALTER TABLE public.website_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role manages orders"
ON public.website_orders FOR ALL
TO service_role
USING (true) WITH CHECK (true);