create extension if not exists pgcrypto;

create type public.plan_id as enum ('free', 'starter', 'plus', 'pro');
create type public.subscription_status as enum ('trialing', 'active', 'past_due', 'canceled', 'incomplete');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  plan public.plan_id not null default 'free',
  daily_limit integer not null default 10,
  stripe_customer_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  stripe_subscription_id text unique not null,
  stripe_price_id text not null,
  plan public.plan_id not null,
  status public.subscription_status not null,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  input_text text not null,
  output_text text not null,
  mode text not null,
  tone text not null,
  language text not null,
  quality_score jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  event_type text not null default 'refinement',
  word_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.api_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  key_hash text not null unique,
  last_used_at timestamptz,
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.documents enable row level security;
alter table public.usage_events enable row level security;
alter table public.api_keys enable row level security;

create policy "Profiles are self-readable" on public.profiles
  for select using (auth.uid() = id);

create policy "Profiles are self-updatable" on public.profiles
  for update using (auth.uid() = id);

create policy "Users can read own subscriptions" on public.subscriptions
  for select using (auth.uid() = user_id);

create policy "Users can read own documents" on public.documents
  for select using (auth.uid() = user_id);

create policy "Users can insert own documents" on public.documents
  for insert with check (auth.uid() = user_id);

create policy "Users can delete own documents" on public.documents
  for delete using (auth.uid() = user_id);

create policy "Users can read own usage" on public.usage_events
  for select using (auth.uid() = user_id);

create policy "Users can insert own usage" on public.usage_events
  for insert with check (auth.uid() = user_id);

create policy "Users can manage own api keys" on public.api_keys
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create index documents_user_created_idx on public.documents(user_id, created_at desc);
create index usage_events_user_created_idx on public.usage_events(user_id, created_at desc);
