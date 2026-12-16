-- Positron Vehicle Tracking initial database schema
create extension if not exists pgcrypto;
create table if not exists public.profiles (id uuid primary key references auth.users(id) on delete cascade, full_name text, role text not null default 'dispatch' check (role in ('admin','dispatch')), created_at timestamptz not null default now());
create table if not exists public.dispatches (id uuid primary key default gen_random_uuid(), consignment_no text not null, customer_name text not null, vehicle_no text not null, driver_name text, origin text not null, destination text not null, status text not null default 'Booked' check (status in ('Booked','Vehicle Assigned','In Transit','Reached Destination','Delivered')), tracking_token uuid not null unique default gen_random_uuid(), created_by uuid references auth.users(id), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index if not exists dispatches_created_at_idx on public.dispatches(created_at desc);
alter table public.profiles enable row level security;
alter table public.dispatches enable row level security;
drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile" on public.profiles for select to authenticated using (id = auth.uid());
drop policy if exists "Authenticated users can read dispatches" on public.dispatches;
create policy "Authenticated users can read dispatches" on public.dispatches for select to authenticated using (true);
drop policy if exists "Authenticated users can create dispatches" on public.dispatches;
create policy "Authenticated users can create dispatches" on public.dispatches for insert to authenticated with check (created_by = auth.uid() or created_by is null);
drop policy if exists "Authenticated users can update dispatches" on public.dispatches;
create policy "Authenticated users can update dispatches" on public.dispatches for update to authenticated using (true) with check (true);
create or replace function public.get_public_tracking(p_token uuid) returns table (consignment_no text, customer_name text, vehicle_no text, origin text, destination text, status text, updated_at timestamptz) language sql security definer set search_path = public as $$ select d.consignment_no,d.customer_name,d.vehicle_no,d.origin,d.destination,d.status,d.updated_at from public.dispatches d where d.tracking_token=p_token limit 1 $$;
grant execute on function public.get_public_tracking(uuid) to anon, authenticated;
create or replace function public.set_updated_at() returns trigger language plpgsql as $$ begin new.updated_at=now(); return new; end; $$;
drop trigger if exists dispatches_updated_at on public.dispatches;
create trigger dispatches_updated_at before update on public.dispatches for each row execute function public.set_updated_at();
-- After creating the first auth user, insert their profile with role admin.
