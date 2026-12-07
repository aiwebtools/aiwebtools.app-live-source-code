DROP FUNCTION IF EXISTS public.top_used_bots();

CREATE TABLE public.top_used_bots (
  slug text PRIMARY KEY,
  usage_rank integer NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.top_used_bots TO anon, authenticated;
GRANT ALL ON public.top_used_bots TO service_role;
ALTER TABLE public.top_used_bots ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read the top used bots" ON public.top_used_bots FOR SELECT TO anon, authenticated USING (true);

CREATE OR REPLACE FUNCTION public.refresh_top_used_bots()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  BEGIN
    IF EXISTS (SELECT 1 FROM public.top_used_bots WHERE updated_at > now() - interval '1 hour') THEN
      RETURN NULL;
    END IF;
    DELETE FROM public.top_used_bots;
    INSERT INTO public.top_used_bots (slug, usage_rank)
    SELECT l.app_slug, (row_number() OVER (ORDER BY count(*) DESC, l.app_slug))::integer
    FROM public.gpt_chat_logs l
    JOIN public.gpt_apps a ON a.slug = l.app_slug AND a.is_active
    WHERE l.status = 'ok' AND l.created_at > now() - interval '30 days'
    GROUP BY l.app_slug
    HAVING count(*) >= 5
    ORDER BY count(*) DESC, l.app_slug
    LIMIT 10;
  EXCEPTION WHEN OTHERS THEN
    NULL;
  END;
  RETURN NULL;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.refresh_top_used_bots() FROM public, anon, authenticated;

CREATE TRIGGER refresh_top_used_bots_after_log
AFTER INSERT ON public.gpt_chat_logs
FOR EACH STATEMENT EXECUTE FUNCTION public.refresh_top_used_bots();