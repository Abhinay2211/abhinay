-- DeviceData Phase 3: price list, quotations, purchases, inventory, spare parts, costs, device components.

create table spare_parts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  part_code text not null unique,
  is_sample boolean not null default false
);

create table price_list_items (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id),
  unit_price numeric(12, 2) not null,
  currency text not null,
  effective_from date not null,
  is_sample boolean not null default false,
  constraint price_list_items_price_chk check (unit_price >= 0)
);

create index price_list_items_product_id_idx on price_list_items (product_id);

create table quotations (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers (id),
  status text not null,
  quoted_on date not null,
  is_sample boolean not null default false,
  constraint quotations_status_chk check (status in ('draft', 'sent', 'accepted', 'declined'))
);

create index quotations_customer_id_idx on quotations (customer_id);

create table quotation_lines (
  id uuid primary key default gen_random_uuid(),
  quotation_id uuid not null references quotations (id),
  product_id uuid not null references products (id),
  quantity integer not null,
  unit_price numeric(12, 2) not null,
  constraint quotation_lines_qty_chk check (quantity > 0),
  constraint quotation_lines_price_chk check (unit_price >= 0)
);

create index quotation_lines_quotation_id_idx on quotation_lines (quotation_id);

create table purchase_references (
  id uuid primary key default gen_random_uuid(),
  supplier_name text not null,
  reference_code text not null unique,
  purchased_on date not null,
  spare_part_id uuid references spare_parts (id),
  is_sample boolean not null default false
);

create index purchase_references_spare_part_id_idx on purchase_references (spare_part_id);

create table inventory_items (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products (id),
  spare_part_id uuid references spare_parts (id),
  quantity_on_hand integer not null,
  is_sample boolean not null default false,
  constraint inventory_items_qty_chk check (quantity_on_hand >= 0),
  constraint inventory_items_one_item_chk check (
    (product_id is not null and spare_part_id is null)
    or (product_id is null and spare_part_id is not null)
  )
);

create unique index inventory_items_product_id_uidx on inventory_items (product_id) where product_id is not null;
create unique index inventory_items_spare_part_id_uidx on inventory_items (spare_part_id) where spare_part_id is not null;

create table device_components (
  id uuid primary key default gen_random_uuid(),
  device_id uuid not null references devices (id),
  spare_part_id uuid not null references spare_parts (id),
  quantity integer not null,
  is_sample boolean not null default false,
  constraint device_components_qty_chk check (quantity > 0)
);

create index device_components_device_id_idx on device_components (device_id);
create index device_components_spare_part_id_idx on device_components (spare_part_id);

create table cost_entries (
  id uuid primary key default gen_random_uuid(),
  related_kind text not null,
  related_id uuid not null,
  amount numeric(12, 2) not null,
  incurred_on date not null,
  is_sample boolean not null default false,
  constraint cost_entries_amount_chk check (amount >= 0),
  constraint cost_entries_related_kind_chk check (
    related_kind in ('quotation', 'purchase', 'maintenance', 'device')
  )
);

create index cost_entries_related_idx on cost_entries (related_kind, related_id);
