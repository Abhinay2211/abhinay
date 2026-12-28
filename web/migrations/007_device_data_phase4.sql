-- DeviceData Phase 4: firmware, configuration history, readings, and monitoring alerts.

create table firmware_releases (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id),
  version text not null,
  released_on date not null,
  is_sample boolean not null default false,
  constraint firmware_releases_product_version_uidx unique (product_id, version)
);

create index firmware_releases_product_id_idx on firmware_releases (product_id);

create table firmware_deployments (
  id uuid primary key default gen_random_uuid(),
  device_id uuid not null references devices (id),
  firmware_release_id uuid not null references firmware_releases (id),
  deployed_at timestamptz not null,
  status text not null,
  is_sample boolean not null default false,
  constraint firmware_deployments_status_chk check (status in ('pending', 'deployed', 'failed'))
);

create index firmware_deployments_device_id_idx on firmware_deployments (device_id);
create index firmware_deployments_firmware_release_id_idx on firmware_deployments (firmware_release_id);

create table configuration_history (
  id uuid primary key default gen_random_uuid(),
  device_id uuid not null references devices (id),
  recorded_at timestamptz not null,
  config_json text not null,
  is_sample boolean not null default false
);

create index configuration_history_device_id_idx on configuration_history (device_id);

create table device_readings (
  id uuid primary key default gen_random_uuid(),
  device_id uuid not null references devices (id),
  recorded_at timestamptz not null,
  metric text not null,
  value text not null,
  is_sample boolean not null default false
);

create index device_readings_device_id_idx on device_readings (device_id);
create index device_readings_recorded_at_idx on device_readings (recorded_at desc);

create table monitoring_alerts (
  id uuid primary key default gen_random_uuid(),
  device_id uuid not null references devices (id),
  raised_at timestamptz not null,
  status text not null,
  message text not null,
  is_sample boolean not null default false,
  constraint monitoring_alerts_status_chk check (status in ('open', 'acknowledged', 'closed'))
);

create index monitoring_alerts_device_id_idx on monitoring_alerts (device_id);
