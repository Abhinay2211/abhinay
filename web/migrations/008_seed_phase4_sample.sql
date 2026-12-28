-- Sample Phase 4 records for firmware, configuration, and monitoring.

insert into firmware_releases (id, product_id, version, released_on, is_sample) values
  ('d0d0d001-d0d0-4d0d-8d0d-d0d0d0d0d001', '33333333-3333-4333-8333-333333333331', '1.4.2', '2026-11-02', true),
  ('d0d0d001-d0d0-4d0d-8d0d-d0d0d0d0d002', '33333333-3333-4333-8333-333333333332', '2.1.0', '2026-10-18', true);

insert into firmware_deployments (id, device_id, firmware_release_id, deployed_at, status, is_sample) values
  ('d0d0d002-d0d0-4d0d-8d0d-d0d0d0d0d001', '44444444-4444-4444-8444-444444444441', 'd0d0d001-d0d0-4d0d-8d0d-d0d0d0d0d001', '2026-11-05 10:00:00+05:30', 'deployed', true),
  ('d0d0d002-d0d0-4d0d-8d0d-d0d0d0d0d002', '44444444-4444-4444-8444-444444444442', 'd0d0d001-d0d0-4d0d-8d0d-d0d0d0d0d002', '2026-10-20 09:30:00+05:30', 'deployed', true);

insert into configuration_history (id, device_id, recorded_at, config_json, is_sample) values
  ('d0d0d003-d0d0-4d0d-8d0d-d0d0d0d0d001', '44444444-4444-4444-8444-444444444441', '2026-11-05 10:05:00+05:30', '{"report_interval_sec":60,"timezone":"Asia/Kolkata"}', true),
  ('d0d0d003-d0d0-4d0d-8d0d-d0d0d0d0d002', '44444444-4444-4444-8444-444444444442', '2026-10-20 09:35:00+05:30', '{"report_interval_sec":120,"alarm_celsius":8}', true);

insert into device_readings (id, device_id, recorded_at, metric, value, is_sample) values
  ('d0d0d004-d0d0-4d0d-8d0d-d0d0d0d0d001', '44444444-4444-4444-8444-444444444441', '2026-12-24 09:10:00+05:30', 'temperature_c', '24.6', true),
  ('d0d0d004-d0d0-4d0d-8d0d-d0d0d0d0d002', '44444444-4444-4444-8444-444444444442', '2026-12-24 09:12:00+05:30', 'temperature_c', '4.1', true);

insert into monitoring_alerts (id, device_id, raised_at, status, message, is_sample) values
  ('d0d0d005-d0d0-4d0d-8d0d-d0d0d0d0d001', '44444444-4444-4444-8444-444444444441', '2026-12-20 09:20:00+05:30', 'open', 'Hub stopped reporting after the site power cut.', true);
