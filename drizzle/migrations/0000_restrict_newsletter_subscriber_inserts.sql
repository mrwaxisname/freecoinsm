DROP POLICY IF EXISTS "Anyone can subscribe" ON public.newsletter_subscribers;
REVOKE INSERT ON TABLE public.newsletter_subscribers FROM PUBLIC, anon, authenticated;
GRANT INSERT (email, source) ON public.newsletter_subscribers TO anon, authenticated;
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
  AND confirmed_at IS NULL
  AND unsubscribed_at IS NULL
);