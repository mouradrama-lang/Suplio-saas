-- ============================================================
-- SUPLIO — Phase 6 : Transactions (commandes, sous-commandes, COD)
-- Script relançable : Supabase → SQL Editor → Run
-- ============================================================

-- 1. Commandes globales (une par validation de panier)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references auth.users (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','confirmed','preparing','shipped','delivered','cancelled','refused')),
  payment_method text not null default 'cod',
  payment_status text not null default 'pending' check (payment_status in ('pending','paid_on_delivery','paid')),
  delivery_address text not null,
  delivery_wilaya text not null,
  delivery_commune text,
  delivery_phone text not null,
  notes text,
  subtotal numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Sous-commandes (une par vendeur, indépendantes)
create table if not exists public.sub_orders (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  supplier_id uuid not null references public.suppliers (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','refused','preparing','shipped','delivered','cancelled')),
  delivery_status text not null default 'pending' check (delivery_status in ('pending','preparing','shipped','delivered')),
  delivery_fee numeric(12,2) not null default 0,
  subtotal numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Articles commandés (prix et nom figés au moment de la commande)
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  sub_order_id uuid not null references public.sub_orders (id) on delete cascade,
  product_id uuid references public.products (id) on delete set null,
  product_name text not null,
  unit text not null,
  price numeric(12,2) not null,
  quantity int not null check (quantity >= 1),
  line_total numeric(12,2) not null,
  created_at timestamptz not null default now()
);

create index if not exists orders_buyer_idx on public.orders (buyer_id);
create index if not exists sub_orders_order_idx on public.sub_orders (order_id);
create index if not exists sub_orders_supplier_idx on public.sub_orders (supplier_id);
create index if not exists order_items_sub_idx on public.order_items (sub_order_id);

-- 4. Privilèges
grant select, insert, update on public.orders to authenticated;
grant select on public.sub_orders to authenticated;
grant update on public.sub_orders to authenticated;
grant select on public.order_items to authenticated;

-- 5. Sécurité RLS
alter table public.orders enable row level security;
alter table public.sub_orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "Acheteur lit ses commandes" on public.orders;
create policy "Acheteur lit ses commandes"
  on public.orders for select using (buyer_id = auth.uid());

drop policy if exists "Acheteur cree ses commandes" on public.orders;
create policy "Acheteur cree ses commandes"
  on public.orders for insert with check (buyer_id = auth.uid());

drop policy if exists "Acheteur annule ses commandes" on public.orders;
create policy "Acheteur annule ses commandes"
  on public.orders for update using (buyer_id = auth.uid())
  with check (buyer_id = auth.uid());

drop policy if exists "Lecture sous-commandes parties prenantes" on public.sub_orders;
create policy "Lecture sous-commandes parties prenantes"
  on public.sub_orders for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.buyer_id = auth.uid()
    )
    or exists (
      select 1 from public.suppliers s
      where s.id = supplier_id and s.owner_id = auth.uid()
    )
  );

drop policy if exists "Vendeur gere ses sous-commandes" on public.sub_orders;
create policy "Vendeur gere ses sous-commandes"
  on public.sub_orders for update using (
    exists (
      select 1 from public.suppliers s
      where s.id = supplier_id and s.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.suppliers s
      where s.id = supplier_id and s.owner_id = auth.uid()
    )
  );

drop policy if exists "Lecture articles parties prenantes" on public.order_items;
create policy "Lecture articles parties prenantes"
  on public.order_items for select using (
    exists (
      select 1 from public.sub_orders so
      join public.orders o on o.id = so.order_id
      where so.id = sub_order_id and o.buyer_id = auth.uid()
    )
    or exists (
      select 1 from public.sub_orders so
      join public.suppliers s on s.id = so.supplier_id
      where so.id = sub_order_id and s.owner_id = auth.uid()
    )
  );

-- 6. Fonction atomique de création de commande (anti-doublons, prix figés)
create or replace function public.create_order(
  p_items jsonb,
  p_delivery jsonb
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_buyer uuid := auth.uid();
  v_order_id uuid;
  v_sub_order_id uuid;
  v_supplier_id uuid;
  v_product public.products;
  v_qty int;
  v_subtotal numeric(12,2);
  v_total numeric(12,2) := 0;
begin
  if v_buyer is null then
    raise exception 'NOT_AUTHENTICATED';
  end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'EMPTY_CART';
  end if;

  -- Verrou anti-doublon : une commande en attente de moins de 30 secondes = refus
  if exists (
    select 1 from public.orders
    where buyer_id = v_buyer and status = 'pending'
      and created_at > now() - interval '30 seconds'
  ) then
    raise exception 'DUPLICATE_ORDER';
  end if;

  insert into public.orders (
    buyer_id, status, payment_method, payment_status,
    delivery_address, delivery_wilaya, delivery_commune, delivery_phone, notes
  ) values (
    v_buyer, 'pending', 'cod', 'pending',
    p_delivery->>'address', p_delivery->>'wilaya',
    nullif(p_delivery->>'commune', ''), p_delivery->>'phone',
    nullif(p_delivery->>'notes', '')
  ) returning id into v_order_id;

  for v_supplier_id in
    select distinct p.supplier_id
    from public.products p
    join jsonb_to_recordset(p_items) as it(product_id uuid, quantity int)
      on p.id = it.product_id
    loop
      insert into public.sub_orders (order_id, supplier_id, status, delivery_status)
      values (v_order_id, v_supplier_id, 'pending', 'pending')
      returning id into v_sub_order_id;

      v_subtotal := 0;
      for v_product, v_qty in
        select p, it.quantity
        from public.products p
        join jsonb_to_recordset(p_items) as it(product_id uuid, quantity int)
          on p.id = it.product_id
        where p.supplier_id = v_supplier_id
        loop
          if v_qty < 1 then
            raise exception 'INVALID_QUANTITY';
          end if;
          insert into public.order_items (
            sub_order_id, product_id, product_name, unit, price, quantity, line_total
          ) values (
            v_sub_order_id, v_product.id, v_product.name, v_product.unit,
            v_product.price, v_qty, v_product.price * v_qty
          );
          v_subtotal := v_subtotal + (v_product.price * v_qty);
        end loop;

      update public.sub_orders
      set subtotal = v_subtotal, total = v_subtotal + delivery_fee
      where id = v_sub_order_id;

      v_total := v_total + v_subtotal;
    end loop;

  if v_total <= 0 then
    raise exception 'EMPTY_CART';
  end if;

  update public.orders
  set subtotal = v_total, total = v_total
  where id = v_order_id;

  return v_order_id;
end;
$$;

revoke execute on function public.create_order(jsonb, jsonb) from anon;
grant execute on function public.create_order(jsonb, jsonb) to authenticated;
