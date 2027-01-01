create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 60),
  text text not null check (char_length(btrim(text)) between 10 and 600),
  date timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 60),
  contact text not null check (char_length(btrim(contact)) between 5 and 120),
  text text not null check (char_length(btrim(text)) between 10 and 1200),
  date timestamptz not null default now()
);

alter table public.reviews enable row level security;
alter table public.inquiries enable row level security;

grant usage on schema public to anon;
grant select, insert on public.reviews to anon;
grant insert on public.inquiries to anon;

drop policy if exists "Anyone can read reviews" on public.reviews;
create policy "Anyone can read reviews"
  on public.reviews for select to anon using (true);

drop policy if exists "Anyone can add reviews" on public.reviews;
create policy "Anyone can add reviews"
  on public.reviews for insert to anon
  with check (
    char_length(btrim(name)) between 2 and 60
    and char_length(btrim(text)) between 10 and 600
  );

drop policy if exists "Anyone can submit inquiries" on public.inquiries;
create policy "Anyone can submit inquiries"
  on public.inquiries for insert to anon
  with check (
    char_length(btrim(name)) between 2 and 60
    and char_length(btrim(contact)) between 5 and 120
    and char_length(btrim(text)) between 10 and 1200
  );
