CREATE OR REPLACE FUNCTION public.top_used_bots()
RETURNS TABLE (slug text, usage_rank integer)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT l.app_slug AS slug, (row_number() OVER (ORDER BY count(*) DESC, l.app_slug))::integer AS usage_rank
  FROM public.gpt_chat_logs l
  JOIN public.gpt_apps a ON a.slug = l.app_slug AND a.is_active
  WHERE l.status = 'ok' AND l.created_at > now() - interval '30 days'
  GROUP BY l.app_slug
  HAVING count(*) >= 5
  ORDER BY count(*) DESC, l.app_slug
  LIMIT 10
$$;

REVOKE EXECUTE ON FUNCTION public.top_used_bots() FROM public;
GRANT EXECUTE ON FUNCTION public.top_used_bots() TO anon, authenticated, service_role;