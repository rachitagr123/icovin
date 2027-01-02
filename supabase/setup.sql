-- Icovin store · run once in Supabase → SQL Editor → New query → paste → Run.
-- Safe to re-run: existing tables are kept. Seed products are inserted only when missing.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  username text unique not null,
  email text,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('admin', 'customer')),
  disabled boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id bigint generated always as identity primary key,
  slug text unique not null,
  name text not null,
  description text not null default '',
  goal text not null default '',
  image text not null default '',
  price_paise integer not null check (price_paise >= 0),
  stock integer not null default 0 check (stock >= 0),
  active boolean not null default true,
  sort integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  id integer primary key default 1 check (id = 1),
  delivery_fee_paise integer not null default 0 check (delivery_fee_paise >= 0)
);

insert into public.settings (id, delivery_fee_paise)
values (1, 0)
on conflict (id) do nothing;

create sequence if not exists public.order_no_seq start 1001;

create table if not exists public.orders (
  id bigint generated always as identity primary key,
  order_no text unique not null,
  user_id uuid not null references public.profiles(id),
  full_name text not null,
  phone text not null,
  address_line text not null,
  city text not null,
  state text not null,
  pin text not null,
  subtotal_paise integer not null,
  delivery_paise integer not null,
  total_paise integer not null,
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'paid', 'failed')),
  status text not null default 'placed' check (status in ('placed', 'packed', 'shipped', 'delivered', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id bigint generated always as identity primary key,
  order_id bigint not null references public.orders on delete cascade,
  product_id bigint references public.products,
  slug text not null,
  name text not null,
  image text,
  qty integer not null check (qty > 0),
  unit_paise integer not null check (unit_paise >= 0)
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin' and not disabled
  )
$$;

create or replace function public.is_customer() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and not disabled
  )
$$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_username text := lower(coalesce(nullif(new.raw_user_meta_data ->> 'username', ''), split_part(new.email, '@', 1)));
begin
  insert into public.profiles (id, username, email, full_name, phone, role)
  values (
    new.id,
    v_username,
    new.email,
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), ''),
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'phone', '')), ''),
    case when v_username = 'admin' or new.email = 'admin@icovin.in' then 'admin' else 'customer' end
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.sign_up_customer(
  p_email text,
  p_password text,
  p_full_name text,
  p_phone text
) returns void
language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_email text := lower(trim(coalesce(p_email, '')));
  v_name text := trim(coalesce(p_full_name, ''));
  v_phone text := trim(coalesce(p_phone, ''));
  v_id uuid := gen_random_uuid();
begin
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Enter a valid email address';
  end if;
  if v_email = 'admin@icovin.in' or split_part(v_email, '@', 1) = 'admin' then
    raise exception 'That email cannot be used';
  end if;
  if length(coalesce(p_password, '')) < 6 then
    raise exception 'Password must be at least 6 characters';
  end if;
  if v_name = '' then
    raise exception 'Please enter your name';
  end if;
  if v_phone !~ '^[0-9]{10}$' then
    raise exception 'Enter a 10-digit mobile number';
  end if;
  if exists (select 1 from auth.users where email = v_email) then
    raise exception 'That email already has an account';
  end if;

  insert into auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change, email_change_token_new,
    email_change_token_current, phone_change, phone_change_token, reauthentication_token
  ) values (
    '00000000-0000-0000-0000-000000000000', v_id, 'authenticated', 'authenticated', v_email,
    extensions.crypt(p_password, extensions.gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}',
    jsonb_build_object('username', split_part(v_email, '@', 1), 'full_name', v_name, 'phone', v_phone),
    now(), now(), '', '', '', '', '', '', '', ''
  );
  insert into auth.identities (
    id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at
  ) values (
    gen_random_uuid(), v_id, v_id::text,
    jsonb_build_object('sub', v_id::text, 'email', v_email, 'email_verified', true),
    'email', now(), now(), now()
  );
end $$;

create or replace function public.place_order(
  p_full_name text,
  p_phone text,
  p_address_line text,
  p_city text,
  p_state text,
  p_pin text,
  p_items jsonb
) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_user uuid := auth.uid();
  v_item jsonb;
  v_product public.products%rowtype;
  v_qty int;
  v_subtotal int := 0;
  v_delivery int := 0;
  v_order public.orders%rowtype;
  v_lines jsonb := '[]'::jsonb;
begin
  if v_user is null or not public.is_customer() then
    raise exception 'Sign in to place an order';
  end if;
  if trim(coalesce(p_full_name, '')) = '' then
    raise exception 'Please enter your name';
  end if;
  if trim(coalesce(p_phone, '')) !~ '^[0-9]{10}$' then
    raise exception 'Enter a 10-digit mobile number';
  end if;
  if trim(coalesce(p_address_line, '')) = '' or trim(coalesce(p_city, '')) = ''
     or trim(coalesce(p_state, '')) = '' or trim(coalesce(p_pin, '')) !~ '^[0-9]{6}$' then
    raise exception 'Enter a complete delivery address and 6-digit PIN';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'Your cart is empty';
  end if;

  select delivery_fee_paise into v_delivery from public.settings where id = 1;
  v_delivery := coalesce(v_delivery, 0);

  for v_item in select * from jsonb_array_elements(p_items) loop
    v_qty := coalesce((v_item ->> 'qty')::int, 0);
    if v_qty < 1 then
      raise exception 'Each item needs a quantity of at least 1';
    end if;
    select * into v_product from public.products where slug = v_item ->> 'slug' and active;
    if not found then
      raise exception 'One of the products is no longer available';
    end if;
    if v_product.stock < v_qty then
      raise exception '% does not have enough stock', v_product.name;
    end if;
    v_subtotal := v_subtotal + (v_product.price_paise * v_qty);
    v_lines := v_lines || jsonb_build_array(jsonb_build_object(
      'product_id', v_product.id,
      'slug', v_product.slug,
      'name', v_product.name,
      'image', v_product.image,
      'qty', v_qty,
      'unit_paise', v_product.price_paise
    ));
  end loop;

  insert into public.orders (
    order_no, user_id, full_name, phone, address_line, city, state, pin,
    subtotal_paise, delivery_paise, total_paise, payment_status, status
  ) values (
    'ICV-' || nextval('public.order_no_seq')::text,
    v_user, trim(p_full_name), trim(p_phone), trim(p_address_line),
    trim(p_city), trim(p_state), trim(p_pin),
    v_subtotal, v_delivery, v_subtotal + v_delivery, 'unpaid', 'placed'
  ) returning * into v_order;

  insert into public.order_items (order_id, product_id, slug, name, image, qty, unit_paise)
  select
    v_order.id,
    (line ->> 'product_id')::bigint,
    line ->> 'slug',
    line ->> 'name',
    line ->> 'image',
    (line ->> 'qty')::int,
    (line ->> 'unit_paise')::int
  from jsonb_array_elements(v_lines) as line;

  update public.products p
  set stock = p.stock - i.qty
  from public.order_items i
  where i.order_id = v_order.id and p.id = i.product_id;

  update public.profiles
  set full_name = coalesce(full_name, trim(p_full_name)),
      phone = coalesce(phone, trim(p_phone))
  where id = v_user;

  return jsonb_build_object('id', v_order.id, 'order_no', v_order.order_no);
end $$;

create or replace function public.admin_list_users()
returns table (
  id uuid, username text, email text, full_name text, phone text,
  role text, disabled boolean, created_at timestamptz, order_count bigint
)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then
    raise exception 'Only admin can do this';
  end if;
  return query
    select p.id, p.username, p.email, p.full_name, p.phone, p.role, p.disabled, p.created_at,
           (select count(*) from public.orders o where o.user_id = p.id)
    from public.profiles p
    order by p.created_at desc;
end $$;

create or replace function public.admin_set_disabled(p_user_id uuid, p_disabled boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then
    raise exception 'Only admin can do this';
  end if;
  if exists (select 1 from public.profiles where id = p_user_id and role = 'admin') then
    raise exception 'The admin account cannot be disabled';
  end if;
  update public.profiles set disabled = p_disabled where id = p_user_id;
end $$;

create or replace function public.admin_set_order_status(p_order_id bigint, p_status text) returns void
language plpgsql security definer set search_path = public as $$
declare
  v_order public.orders%rowtype;
begin
  if not public.is_admin() then
    raise exception 'Only admin can do this';
  end if;
  if p_status not in ('placed', 'packed', 'shipped', 'delivered', 'cancelled') then
    raise exception 'Unknown order status';
  end if;
  select * into v_order from public.orders where id = p_order_id;
  if not found then
    raise exception 'Order not found';
  end if;
  if v_order.status = 'cancelled' then
    raise exception 'A cancelled order cannot be changed';
  end if;
  if p_status = 'cancelled' and v_order.status <> 'cancelled' then
    update public.products p
    set stock = p.stock + i.qty
    from public.order_items i
    where i.order_id = v_order.id and p.id = i.product_id;
  end if;
  update public.orders set status = p_status where id = p_order_id;
end $$;

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.settings enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "read own or admin profiles" on public.profiles;
create policy "read own or admin profiles" on public.profiles
  for select using (id = auth.uid() or public.is_admin());

drop policy if exists "update own profile" on public.profiles;
create policy "update own profile" on public.profiles
  for update using (id = auth.uid() and not disabled)
  with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));

drop policy if exists "public read active products" on public.products;
create policy "public read active products" on public.products
  for select using (active or public.is_admin());

drop policy if exists "admin write products" on public.products;
create policy "admin write products" on public.products
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public read settings" on public.settings;
create policy "public read settings" on public.settings
  for select using (true);

drop policy if exists "admin write settings" on public.settings;
create policy "admin write settings" on public.settings
  for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "read own or admin orders" on public.orders;
create policy "read own or admin orders" on public.orders
  for select using (user_id = auth.uid() or public.is_admin());

drop policy if exists "read own or admin order items" on public.order_items;
create policy "read own or admin order items" on public.order_items
  for select using (
    public.is_admin() or exists (
      select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()
    )
  );

grant usage on schema public to anon, authenticated;
grant select on public.products, public.settings to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select on public.orders, public.order_items to authenticated;
grant insert, update, delete on public.products to authenticated;
grant update on public.settings to authenticated;
grant execute on function public.sign_up_customer(text, text, text, text) to anon, authenticated;
grant execute on function public.place_order(text, text, text, text, text, text, jsonb) to authenticated;
grant execute on function public.admin_list_users() to authenticated;
grant execute on function public.admin_set_disabled(uuid, boolean) to authenticated;
grant execute on function public.admin_set_order_status(bigint, text) to authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_customer() to authenticated;

insert into public.products (slug, name, description, goal, image, price_paise, stock, active, sort)
values
  ('snooz', 'Snooz', 'An oral film with melatonin, L-theanine and chamomile extract.', 'Sleep & Relaxation', '/images/thumbnails/snooz.webp', 79900, 40, true, 1),
  ('visionz', 'Visionz', 'An oral film with lutein, zeaxanthin and astaxanthin.', 'Screen Comfort', '/images/thumbnails/visionz.webp', 89900, 40, true, 2),
  ('sparkz', 'Sparkz', 'A coffee-flavoured strip with caffeine, L-theanine and vitamins B6 and B12.', 'Energy & Focus', '/images/thumbnails/sparkz.webp', 69900, 40, true, 3),
  ('wingz', 'Wingz', 'AB-Fortis microencapsulated iron, L-methylfolate and vitamins B12 and C in one strip.', 'Iron & Vitamins', '/images/thumbnails/wingz.webp', 84900, 40, true, 4),
  ('twelvz', 'Twelvz', 'Each strip contains 1,500 mcg of vitamin B12 in the form of methylcobalamin.', 'Vitamin B12', '/images/thumbnails/twelvz.webp', 49900, 40, true, 5)
on conflict (slug) do nothing;
