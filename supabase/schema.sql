-- ============================================================
-- SUPLIO — Phase 4 : Authentification
-- À exécuter une seule fois dans Supabase → SQL Editor → New query → Run
-- ============================================================

-- 1. Table des profils (rôles : buyer = acheteur, supplier = fournisseur, admin = administrateur)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'buyer' check (role in ('buyer', 'supplier', 'admin')),
  full_name text,
  company_name text,
  phone text,
  wilaya text,
  commune text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Lecture de son propre profil" on public.profiles;
create policy "Lecture de son propre profil"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Creation de son propre profil" on public.profiles;
create policy "Creation de son propre profil"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Modification de son propre profil" on public.profiles;
create policy "Modification de son propre profil"
  on public.profiles for update
  using (auth.uid() = id);

-- 2. Creation automatique du profil a l'inscription (les metadonnees du formulaire sont recopiees)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, role, full_name, company_name, phone, wilaya)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'role', 'buyer'),
    nullif(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'company_name', ''),
    nullif(new.raw_user_meta_data ->> 'phone', ''),
    nullif(new.raw_user_meta_data ->> 'wilaya', '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
