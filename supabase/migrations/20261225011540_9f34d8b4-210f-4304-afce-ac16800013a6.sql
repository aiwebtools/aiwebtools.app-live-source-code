create table if not exists public.sign_in_attempts (
  key text primary key,
  attempts int not null,
  window_start timestamptz not null default now()
);
grant all on public.sign_in_attempts to service_role;
alter table public.sign_in_attempts enable row level security;
revoke all on public.sign_in_attempts from anon, authenticated;

create or replace function public.take_sign_in_attempt(_key text, _limit int, _window interval)
returns boolean
language sql
set search_path = ''
as $$
  insert into public.sign_in_attempts as a (key, attempts) values (_key, 1)
  on conflict (key) do update set
    attempts = case when a.window_start < now() - _window then 1 else a.attempts + 1 end,
    window_start = case when a.window_start < now() - _window then now() else a.window_start end
  returning a.attempts <= _limit;
$$;
revoke execute on function public.take_sign_in_attempt(text, int, interval) from public, anon, authenticated;
grant execute on function public.take_sign_in_attempt(text, int, interval) to service_role;

create or replace function public.return_sign_in_attempt(_key text)
returns void
language sql
set search_path = ''
as $$
  update public.sign_in_attempts set attempts = greatest(attempts - 1, 0) where key = _key;
$$;
revoke execute on function public.return_sign_in_attempt(text) from public, anon, authenticated;
grant execute on function public.return_sign_in_attempt(text) to service_role;