-- DeviceData Phase 2: maintenance, site visits, complaints, tasks, warranty, AMC.

create table maintenance_jobs (
  id uuid primary key default gen_random_uuid(),
  device_id uuid not null references devices (id),
  site_id uuid not null references sites (id),
  incident_id uuid references incidents (id),
  scheduled_for timestamptz not null,
  status text not null,
  summary text not null,
  is_sample boolean not null default false,
  constraint maintenance_jobs_status_chk check (status in ('scheduled', 'completed', 'cancelled'))
);

create index maintenance_jobs_device_id_idx on maintenance_jobs (device_id);
create index maintenance_jobs_site_id_idx on maintenance_jobs (site_id);
create index maintenance_jobs_scheduled_for_idx on maintenance_jobs (scheduled_for);

create table site_visits (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references sites (id),
  device_id uuid references devices (id),
  visited_at timestamptz not null,
  purpose text not null,
  outcome text not null,
  is_sample boolean not null default false
);

create index site_visits_site_id_idx on site_visits (site_id);
create index site_visits_device_id_idx on site_visits (device_id);

create table complaints (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers (id),
  site_id uuid references sites (id),
  device_id uuid references devices (id),
  incident_id uuid references incidents (id),
  title text not null,
  description text not null,
  status text not null,
  opened_at timestamptz not null default now(),
  is_sample boolean not null default false,
  constraint complaints_status_chk check (status in ('open', 'in_progress', 'closed'))
);

create index complaints_customer_id_idx on complaints (customer_id);
create index complaints_site_id_idx on complaints (site_id);
create index complaints_device_id_idx on complaints (device_id);

create table warranties (
  id uuid primary key default gen_random_uuid(),
  device_id uuid not null references devices (id),
  starts_on date not null,
  ends_on date not null,
  is_sample boolean not null default false,
  constraint warranties_dates_chk check (ends_on >= starts_on)
);

create index warranties_device_id_idx on warranties (device_id);
create index warranties_ends_on_idx on warranties (ends_on);

create table amc_contracts (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers (id),
  starts_on date not null,
  ends_on date not null,
  status text not null,
  is_sample boolean not null default false,
  constraint amc_contracts_status_chk check (status in ('active', 'expired', 'cancelled')),
  constraint amc_contracts_dates_chk check (ends_on >= starts_on)
);

create index amc_contracts_customer_id_idx on amc_contracts (customer_id);
create index amc_contracts_ends_on_idx on amc_contracts (ends_on);

create table amc_contract_devices (
  contract_id uuid not null references amc_contracts (id),
  device_id uuid not null references devices (id),
  primary key (contract_id, device_id)
);

create index amc_contract_devices_device_id_idx on amc_contract_devices (device_id);

create table tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  status text not null,
  due_at timestamptz not null,
  related_kind text not null,
  related_id uuid not null,
  is_sample boolean not null default false,
  constraint tasks_status_chk check (status in ('open', 'done')),
  constraint tasks_related_kind_chk check (
    related_kind in ('maintenance', 'site_visit', 'complaint', 'incident', 'warranty', 'amc')
  )
);

create index tasks_due_at_idx on tasks (due_at);
create index tasks_related_idx on tasks (related_kind, related_id);
