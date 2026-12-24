-- Sample records for empty-screen avoidance. UI labels every row with is_sample = true.

insert into customers (id, name, contact_name, contact_email, contact_phone, is_sample) values
  ('11111111-1111-4111-8111-111111111111', 'Northwind Clinics', 'Priya Shah', 'priya.shah@example.com', '020-4000-1100', true),
  ('11111111-1111-4111-8111-111111111112', 'Harbor Logistics', 'Rahul Mehta', 'rahul.mehta@example.com', '022-4000-2200', true);

insert into sites (id, customer_id, name, address, is_sample) values
  ('22222222-2222-4222-8222-222222222221', '11111111-1111-4111-8111-111111111111', 'Pune Clinic', '14 FC Road, Pune', true),
  ('22222222-2222-4222-8222-222222222222', '11111111-1111-4111-8111-111111111111', 'Mumbai Lab', '88 Andheri East, Mumbai', true),
  ('22222222-2222-4222-8222-222222222223', '11111111-1111-4111-8111-111111111112', 'Nhava Sheva Yard', 'Gate 3, JNPT, Navi Mumbai', true);

insert into products (id, name, model_code, is_sample) values
  ('33333333-3333-4333-8333-333333333331', 'EnvSense Hub', 'ES-100', true),
  ('33333333-3333-4333-8333-333333333332', 'ColdTrack Logger', 'CT-20', true);

insert into devices (id, product_id, serial_number, customer_id, site_id, status, is_sample) values
  ('44444444-4444-4444-8444-444444444441', '33333333-3333-4333-8333-333333333331', 'ES100-00041', '11111111-1111-4111-8111-111111111111', '22222222-2222-4222-8222-222222222221', 'installed', true),
  ('44444444-4444-4444-8444-444444444442', '33333333-3333-4333-8333-333333333332', 'CT20-00118', '11111111-1111-4111-8111-111111111112', '22222222-2222-4222-8222-222222222223', 'installed', true),
  ('44444444-4444-4444-8444-444444444443', '33333333-3333-4333-8333-333333333331', 'ES100-00042', null, null, 'in_stock', true);

insert into incidents (id, device_id, site_id, title, description, status, severity, reported_at, is_sample) values
  ('55555555-5555-4555-8555-555555555551', '44444444-4444-4444-8444-444444444441', '22222222-2222-4222-8222-222222222221', 'Hub offline after power cut', 'EnvSense Hub ES100-00041 stopped reporting after a site power interruption.', 'open', 'high', '2026-12-20 09:15:00+05:30', true),
  ('55555555-5555-4555-8555-555555555552', '44444444-4444-4444-8444-444444444442', '22222222-2222-4222-8222-222222222223', 'Logger temperature spike', 'ColdTrack Logger CT20-00118 recorded a short temperature spike during unloading.', 'resolved', 'medium', '2026-12-12 16:40:00+05:30', true);
