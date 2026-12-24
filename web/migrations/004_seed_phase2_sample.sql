-- Sample Phase 2 records. Dates sit near the Phase 1 seed window so reminders are visible.

insert into maintenance_jobs (id, device_id, site_id, incident_id, scheduled_for, status, summary, is_sample) values
  ('66666666-6666-4666-8666-666666666661', '44444444-4444-4444-8444-444444444441', '22222222-2222-4222-8222-222222222221', '55555555-5555-4555-8555-555555555551', '2026-12-28 10:00:00+05:30', 'scheduled', 'Inspect hub after the power-cut incident.', true),
  ('66666666-6666-4666-8666-666666666662', '44444444-4444-4444-8444-444444444442', '22222222-2222-4222-8222-222222222223', '55555555-5555-4555-8555-555555555552', '2026-12-14 11:30:00+05:30', 'completed', 'Checked logger calibration after the temperature spike.', true);

insert into site_visits (id, site_id, device_id, visited_at, purpose, outcome, is_sample) values
  ('77777777-7777-4777-8777-777777777771', '22222222-2222-4222-8222-222222222221', '44444444-4444-4444-8444-444444444441', '2026-12-21 15:00:00+05:30', 'Power-cut follow-up', 'Hub restarted; monitoring overnight.', true),
  ('77777777-7777-4777-8777-777777777772', '22222222-2222-4222-8222-222222222223', '44444444-4444-4444-8444-444444444442', '2026-12-13 09:45:00+05:30', 'Logger inspection', 'Probe reseated; readings stable.', true);

insert into complaints (id, customer_id, site_id, device_id, incident_id, title, description, status, opened_at, is_sample) values
  ('88888888-8888-4888-8888-888888888881', '11111111-1111-4111-8111-111111111111', '22222222-2222-4222-8222-222222222221', '44444444-4444-4444-8444-444444444441', '55555555-5555-4555-8555-555555555551', 'Clinic hub still dropping offline', 'Northwind reported the Pune hub going offline again after the power cut.', 'open', '2026-12-21 08:20:00+05:30', true);

insert into warranties (id, device_id, starts_on, ends_on, is_sample) values
  ('99999999-9999-4999-8999-999999999991', '44444444-4444-4444-8444-444444444441', '2026-01-15', '2027-01-14', true),
  ('99999999-9999-4999-8999-999999999992', '44444444-4444-4444-8444-444444444442', '2025-12-01', '2026-12-31', true);

insert into amc_contracts (id, customer_id, starts_on, ends_on, status, is_sample) values
  ('aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaaa1', '11111111-1111-4111-8111-111111111111', '2026-04-01', '2027-03-31', 'active', true),
  ('aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaaa2', '11111111-1111-4111-8111-111111111112', '2026-01-01', '2026-12-31', 'active', true);

insert into amc_contract_devices (contract_id, device_id) values
  ('aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaaa1', '44444444-4444-4444-8444-444444444441'),
  ('aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaaa2', '44444444-4444-4444-8444-444444444442');

insert into tasks (id, title, status, due_at, related_kind, related_id, is_sample) values
  ('bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbbb1', 'Confirm overnight hub readings', 'open', '2026-12-26 18:00:00+05:30', 'complaint', '88888888-8888-4888-8888-888888888881', true),
  ('bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbbb2', 'Bring spare power adapter to Pune visit', 'open', '2026-12-28 09:00:00+05:30', 'maintenance', '66666666-6666-4666-8666-666666666661', true);
