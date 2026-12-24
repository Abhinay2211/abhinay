-- DeviceData Phase 1: customers, sites, products, devices, incidents.
-- Later phases add tables; they do not rename or drop these.

create table customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact_name text,
  contact_email text,
  contact_phone text,
  is_sample boolean not null default false
);

create table sites (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers (id),
  name text not null,
  address text not null,
  is_sample boolean not null default false
);

create index sites_customer_id_idx on sites (customer_id);

create table products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  model_code text not null unique,
  is_sample boolean not null default false
);

create table devices (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id),
  serial_number text not null unique,
  customer_id uuid references customers (id),
  site_id uuid references sites (id),
  status text not null,
  is_sample boolean not null default false,
  constraint devices_status_chk check (status in ('in_stock', 'installed', 'decommissioned')),
  constraint devices_install_chk check (
    (customer_id is null and site_id is null)
    or (customer_id is not null and site_id is not null)
  ),
  constraint devices_installed_chk check (
    status <> 'installed' or (customer_id is not null and site_id is not null)
  )
);

create index devices_product_id_idx on devices (product_id);
create index devices_customer_id_idx on devices (customer_id);
create index devices_site_id_idx on devices (site_id);

create table incidents (
  id uuid primary key default gen_random_uuid(),
  device_id uuid not null references devices (id),
  site_id uuid not null references sites (id),
  title text not null,
  description text not null,
  status text not null,
  severity text not null,
  reported_at timestamptz not null default now(),
  is_sample boolean not null default false,
  constraint incidents_status_chk check (status in ('open', 'investigating', 'resolved')),
  constraint incidents_severity_chk check (severity in ('low', 'medium', 'high'))
);

create index incidents_device_id_idx on incidents (device_id);
create index incidents_site_id_idx on incidents (site_id);
