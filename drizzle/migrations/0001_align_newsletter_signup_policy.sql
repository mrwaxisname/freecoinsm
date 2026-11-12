REVOKE INSERT ON TABLE public.newsletter_subscribers FROM anon, authenticated;
GRANT INSERT (email, source, status, confirmed_at) ON public.newsletter_subscribers TO anon, authenticated;
DROP POLICY IF EXISTS "Visitors can submit newsletter signups" ON public.newsletter_subscribers;
CREATE POLICY "Visitors can submit newsletter signups"
ON public.newsletter_subscribers
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(email) BETWEEN 3 AND 255
  AND email = lower(btrim(email))
  AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  AND source = 'landing_page'
  AND status = 'confirmed'
  AND confirmed_at IS NOT NULL
  AND confirmed_at <= now()
  AND unsubscribed_at IS NULL
);