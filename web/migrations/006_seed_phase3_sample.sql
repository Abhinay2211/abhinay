-- Sample Phase 3 records for commercial activity and component tracing.

insert into spare_parts (id, name, part_code, is_sample) values
  ('c0ffee01-c0ff-4c0f-8c0f-c0ffeec0ff01', 'Hub power adapter', 'PA-12V', true),
  ('c0ffee01-c0ff-4c0f-8c0f-c0ffeec0ff02', 'Logger temperature probe', 'TP-CT20', true);

insert into price_list_items (id, product_id, unit_price, currency, effective_from, is_sample) values
  ('c0ffee02-c0ff-4c0f-8c0f-c0ffeec0ff01', '33333333-3333-4333-8333-333333333331', 18500.00, 'INR', '2026-04-01', true),
  ('c0ffee02-c0ff-4c0f-8c0f-c0ffeec0ff02', '33333333-3333-4333-8333-333333333332', 9200.00, 'INR', '2026-04-01', true);

insert into quotations (id, customer_id, status, quoted_on, is_sample) values
  ('c0ffee03-c0ff-4c0f-8c0f-c0ffeec0ff01', '11111111-1111-4111-8111-111111111111', 'sent', '2026-12-10', true);

insert into quotation_lines (id, quotation_id, product_id, quantity, unit_price) values
  ('c0ffee04-c0ff-4c0f-8c0f-c0ffeec0ff01', 'c0ffee03-c0ff-4c0f-8c0f-c0ffeec0ff01', '33333333-3333-4333-8333-333333333331', 2, 18500.00);

insert into purchase_references (id, supplier_name, reference_code, purchased_on, spare_part_id, is_sample) values
  ('c0ffee05-c0ff-4c0f-8c0f-c0ffeec0ff01', 'Volt Supply Co', 'PO-4418', '2026-11-18', 'c0ffee01-c0ff-4c0f-8c0f-c0ffeec0ff01', true);

insert into inventory_items (id, product_id, spare_part_id, quantity_on_hand, is_sample) values
  ('c0ffee06-c0ff-4c0f-8c0f-c0ffeec0ff01', '33333333-3333-4333-8333-333333333331', null, 1, true),
  ('c0ffee06-c0ff-4c0f-8c0f-c0ffeec0ff02', null, 'c0ffee01-c0ff-4c0f-8c0f-c0ffeec0ff01', 6, true),
  ('c0ffee06-c0ff-4c0f-8c0f-c0ffeec0ff03', null, 'c0ffee01-c0ff-4c0f-8c0f-c0ffeec0ff02', 4, true);

insert into device_components (id, device_id, spare_part_id, quantity, is_sample) values
  ('c0ffee07-c0ff-4c0f-8c0f-c0ffeec0ff01', '44444444-4444-4444-8444-444444444441', 'c0ffee01-c0ff-4c0f-8c0f-c0ffeec0ff01', 1, true),
  ('c0ffee07-c0ff-4c0f-8c0f-c0ffeec0ff02', '44444444-4444-4444-8444-444444444442', 'c0ffee01-c0ff-4c0f-8c0f-c0ffeec0ff02', 1, true);

insert into cost_entries (id, related_kind, related_id, amount, incurred_on, is_sample) values
  ('c0ffee08-c0ff-4c0f-8c0f-c0ffeec0ff01', 'purchase', 'c0ffee05-c0ff-4c0f-8c0f-c0ffeec0ff01', 2400.00, '2026-11-18', true),
  ('c0ffee08-c0ff-4c0f-8c0f-c0ffeec0ff02', 'maintenance', '66666666-6666-4666-8666-666666666661', 1500.00, '2026-12-28', true);
