-- ============================================================
-- SUPLIO — Phase 5 : Marketplace (fournisseurs + produits)
-- Script relançable sans erreur : Supabase → SQL Editor → Run
-- ============================================================

-- 1. Table des fournisseurs (owner_id = compte lié ; NULL pour les fiches de démonstration)
create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid unique references public.profiles (id) on delete set null,
  slug text unique not null,
  name text not null,
  type text not null default 'Grossiste',
  wilaya text not null default 'Alger',
  commune text,
  description text,
  verification_status text not null default 'pending' check (verification_status in ('verified', 'pending')),
  member_since int not null default 2026,
  created_at timestamptz not null default now()
);

-- 2. Table des produits (tarifs dégressifs stockés en JSON)
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers (id) on delete cascade,
  slug text unique not null,
  name text not null,
  brand text,
  reference text,
  category_slug text not null,
  description text,
  unit text not null,
  price numeric(12,2) not null check (price >= 0),
  tiers jsonb not null default '[]'::jsonb,
  min_order int not null default 1 check (min_order >= 1),
  in_stock boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products (category_slug);
create index if not exists products_supplier_idx on public.products (supplier_id);

-- 3. Privilèges des rôles Supabase
grant select on public.products to anon, authenticated;
grant select on public.suppliers to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant insert, update, delete on public.suppliers to authenticated;

-- 3. Sécurité RLS
alter table public.suppliers enable row level security;
alter table public.products enable row level security;

drop policy if exists "Lecture publique des fournisseurs" on public.suppliers;
create policy "Lecture publique des fournisseurs"
  on public.suppliers for select using (true);

drop policy if exists "Gestion de sa fiche fournisseur" on public.suppliers;
create policy "Gestion de sa fiche fournisseur"
  on public.suppliers for insert
  with check (owner_id = auth.uid());

drop policy if exists "Modification de sa fiche fournisseur" on public.suppliers;
create policy "Modification de sa fiche fournisseur"
  on public.suppliers for update
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

drop policy if exists "Lecture publique des produits" on public.products;
create policy "Lecture publique des produits"
  on public.products for select using (true);

drop policy if exists "Creation de ses produits" on public.products;
create policy "Creation de ses produits"
  on public.products for insert
  with check (
    exists (select 1 from public.suppliers s where s.id = supplier_id and s.owner_id = auth.uid())
  );

drop policy if exists "Modification de ses produits" on public.products;
create policy "Modification de ses produits"
  on public.products for update
  using (
    exists (select 1 from public.suppliers s where s.id = supplier_id and s.owner_id = auth.uid())
  )
  with check (
    exists (select 1 from public.suppliers s where s.id = supplier_id and s.owner_id = auth.uid())
  );

drop policy if exists "Suppression de ses produits" on public.products;
create policy "Suppression de ses produits"
  on public.products for delete
  using (
    exists (select 1 from public.suppliers s where s.id = supplier_id and s.owner_id = auth.uid())
  );

-- 4. Stockage des images produits (bucket public)
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Lecture publique des images produits" on storage.objects;
create policy "Lecture publique des images produits"
  on storage.objects for select using (bucket_id = 'product-images');

drop policy if exists "Upload par utilisateurs connectes" on storage.objects;
create policy "Upload par utilisateurs connectes"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'product-images');

drop policy if exists "Modification de ses images" on storage.objects;
create policy "Modification de ses images"
  on storage.objects for update to authenticated
  using (bucket_id = 'product-images')
  with check (bucket_id = 'product-images');

drop policy if exists "Suppression de ses images" on storage.objects;
create policy "Suppression de ses images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'product-images');

-- 5. Données de démonstration (fournisseurs fictifs sans compte lié)
insert into public.suppliers (slug, name, type, wilaya, commune, description, verification_status, member_since)
values
  ('atlas-distribution', 'Atlas Distribution', 'Grossiste', 'Alger', 'Bab Ezzouar', 'Grossiste multi-catégories au service des épiceries et détaillants de la région d''Alger. Livraison rapide et tarifs dégressifs.', 'verified', 2024),
  ('milah-agroalimentaire', 'Milah Agroalimentaire', 'Fabricant', 'Blida', 'Ouled Yaïch', 'Fabricant algérien de produits alimentaires de base : semoules, farines et conserves pour la distribution.', 'verified', 2024),
  ('import-tech-dz', 'Import Tech DZ', 'Importateur', 'Alger', 'Hussein Dey', 'Importateur d''accessoires électroniques et de petit électroménager pour les revendeurs.', 'pending', 2025),
  ('condor-emballage', 'Condor Emballage', 'Fabricant', 'Alger', 'Rouiba', 'Fabricant d''emballages et de sacs d''emballage pour commerces et industries.', 'verified', 2025),
  ('el-djazair-hygiene', 'El Djazaïr Hygiène', 'Distributeur', 'Tipaza', 'Cherchell', 'Distributeur de produits d''hygiène et d''entretien pour commerces, restaurants et collectivités.', 'pending', 2025),
  ('sahel-textile', 'Sahel Textile', 'Grossiste', 'Alger', 'La Casbah', 'Grossiste en textile et prêt-à-porter pour détaillants de tout le territoire.', 'pending', 2025)
on conflict (slug) do nothing;

insert into public.products (supplier_id, slug, name, brand, reference, category_slug, description, unit, price, tiers, min_order, in_stock)
values
  ((select id from public.suppliers where slug = 'milah-agroalimentaire'), 'huile-de-tournesol-5l', 'Huile de tournesol bidon 5 L', 'Milah', 'ML-HU5-001', 'epicerie', 'Huile de tournesol raffinée, idéale pour la cuisson et la friture. Carton de 4 bidons de 5 L.', 'Carton (4 × 5 L)', 6400, '[{"minQuantity":10,"price":6200},{"minQuantity":50,"price":5900},{"minQuantity":100,"price":5600}]'::jsonb, 5, true),
  ((select id from public.suppliers where slug = 'milah-agroalimentaire'), 'semoule-sac-25kg', 'Semoule extra sac 25 kg', 'Milah', 'ML-SM25-002', 'alimentation-generale', 'Semoule extra de blé dur, qualité supérieure, conditionnée en sac de 25 kg.', 'Sac 25 kg', 2750, '[{"minQuantity":20,"price":2650},{"minQuantity":100,"price":2500}]'::jsonb, 10, true),
  ((select id from public.suppliers where slug = 'atlas-distribution'), 'eau-minerale-pack-6x15l', 'Eau minérale pack 6 × 1,5 L', 'Aqua Nour', 'AT-EA6-003', 'boissons', 'Eau minérale naturelle, pack de 6 bouteilles de 1,5 L. Palette de 100 packs disponible.', 'Pack 6 × 1,5 L', 420, '[{"minQuantity":50,"price":400},{"minQuantity":200,"price":380}]'::jsonb, 24, true),
  ((select id from public.suppliers where slug = 'atlas-distribution'), 'cafe-moulu-pack-12x250g', 'Café moulu pack 12 × 250 g', 'Kahwa DZ', 'AT-CA12-004', 'boissons', 'Café moulu torréfié à l''algérienne, pack de 12 paquets de 250 g.', 'Pack 12 × 250 g', 3800, '[{"minQuantity":20,"price":3600}]'::jsonb, 6, true),
  ((select id from public.suppliers where slug = 'condor-emballage'), 'sac-plastic-cabas-50u', 'Sacs cabas plastifiés (lot de 50)', 'Condor', 'CE-SC50-005', 'emballages', 'Sacs cabas avec anse renforcée, format commerçant, personnalisables sur commande.', 'Lot de 50', 950, '[{"minQuantity":20,"price":890},{"minQuantity":100,"price":820}]'::jsonb, 10, true),
  ((select id from public.suppliers where slug = 'condor-emballage'), 'carton-double-canaux-60x40', 'Cartons double canaux 60 × 40 cm', 'Condor', 'CE-CD60-006', 'emballages', 'Cartons d''expédition double canaux, résistants, livrés à plats par lot de 25.', 'Lot de 25', 2200, '[{"minQuantity":10,"price":2050}]'::jsonb, 5, true),
  ((select id from public.suppliers where slug = 'el-djazair-hygiene'), 'detergent-liquide-5l', 'Détergent liquide multi-usages 5 L', 'Net Plus', 'ED-DE5-007', 'hygiene-entretien', 'Détergent concentré pour sols et surfaces, bidon 5 L, fabrication locale.', 'Bidon 5 L', 1250, '[{"minQuantity":12,"price":1180},{"minQuantity":60,"price":1090}]'::jsonb, 6, true),
  ((select id from public.suppliers where slug = 'el-djazair-hygiene'), 'savon-liquide-mains-500ml', 'Savon liquide pour les mains 500 ml', 'Net Plus', 'ED-SL50-008', 'hygiene-entretien', 'Savon liquide doux, carton de 24 flacons de 500 ml avec pompe.', 'Carton 24 × 500 ml', 3400, '[{"minQuantity":10,"price":3200}]'::jsonb, 4, false),
  ((select id from public.suppliers where slug = 'import-tech-dz'), 'chargeurs-usb-c-lot-20', 'Chargeurs USB-C rapid charge (lot de 20)', 'TechLine', 'IT-CH20-009', 'electronique', 'Chargeurs USB-C 20 W rapid charge, garantis 6 mois, lot de 20 pièces.', 'Lot de 20', 6500, '[{"minQuantity":5,"price":6200}]'::jsonb, 2, true),
  ((select id from public.suppliers where slug = 'import-tech-dz'), 'ecouteurs-filaires-lot-30', 'Écouteurs filaires 3,5 mm (lot de 30)', 'TechLine', 'IT-EC30-010', 'electronique', 'Écouteurs filaires jack 3,5 mm, son stéréo, idéal pour revente en détail.', 'Lot de 30', 5400, '[{"minQuantity":10,"price":5100}]'::jsonb, 2, true),
  ((select id from public.suppliers where slug = 'sahel-textile'), 't-shirts-coton-lot-50', 'T-shirts coton unisexe (lot de 50)', 'Sahel Basic', 'ST-TS50-011', 'textile', 'T-shirts coton 180 g/m², tailles assorties S à XXL, coloris au choix.', 'Lot de 50', 12500, '[{"minQuantity":4,"price":12000},{"minQuantity":10,"price":11500}]'::jsonb, 2, true),
  ((select id from public.suppliers where slug = 'atlas-distribution'), 'ramettes-papier-a4', 'Ramettes papier A4 80 g (carton 5)', 'PaperDZ', 'FB-RAA4-012', 'fournitures-bureau', 'Papier A4 80 g/m², blanc, carton de 5 ramettes de 500 feuilles.', 'Carton 5 ramettes', 2900, '[{"minQuantity":10,"price":2750}]'::jsonb, 4, true)
on conflict (slug) do nothing;
