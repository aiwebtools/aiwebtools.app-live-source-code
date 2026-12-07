CREATE TABLE public.audiobook_requests (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  request_key uuid NOT NULL UNIQUE,
  name text NOT NULL,
  email text NOT NULL,
  book_title text NOT NULL,
  details text,
  notification_status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.audiobook_requests TO authenticated;
GRANT ALL ON public.audiobook_requests TO service_role;
ALTER TABLE public.audiobook_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can view audiobook requests" ON public.audiobook_requests
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER update_audiobook_requests_updated_at BEFORE UPDATE ON public.audiobook_requests
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();