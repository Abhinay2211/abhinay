# DeviceData schema

Phase 1, Phase 2, Phase 3, and Phase 4 tables are in `migrations/`.

## Phase 1 (created)

**customers** — `id`, `name`, `contact_name`, `contact_email`, `contact_phone`, `is_sample`

**sites** — `id`, `customer_id`, `name`, `address`, `is_sample`  
A site belongs to one customer.

**products** — `id`, `name`, `model_code`, `is_sample`

**devices** — `id`, `product_id`, `serial_number`, `customer_id`, `site_id`, `status`, `is_sample`  
A device is a product unit. When installed, it is linked to a customer and a site. `status` is `in_stock`, `installed`, or `decommissioned`.

**incidents** — `id`, `device_id`, `site_id`, `title`, `description`, `status`, `severity`, `reported_at`, `is_sample`  
An incident belongs to a device and a site.

`is_sample` marks seed rows so the UI can label them.

## Phase 2 (created)

**maintenance_jobs** — `id`, `device_id`, `site_id`, `incident_id`, `scheduled_for`, `status`, `summary`, `is_sample`  
A maintenance job is for a device at a site. `incident_id` is set when the job follows an incident. `status` is `scheduled`, `completed`, or `cancelled`.

**site_visits** — `id`, `site_id`, `device_id`, `visited_at`, `purpose`, `outcome`, `is_sample`  
A visit is at a site. `device_id` is set when the visit is about one device.

**complaints** — `id`, `customer_id`, `site_id`, `device_id`, `incident_id`, `title`, `description`, `status`, `opened_at`, `is_sample`  
A complaint belongs to a customer. Site, device, and incident are set when known. `status` is `open`, `in_progress`, or `closed`.

**tasks** — `id`, `title`, `status`, `due_at`, `related_kind`, `related_id`, `is_sample`  
A task follows one service record. `related_kind` is `maintenance`, `site_visit`, `complaint`, `incident`, `warranty`, or `amc`. `status` is `open` or `done`.

**warranties** — `id`, `device_id`, `starts_on`, `ends_on`, `is_sample`

**amc_contracts** — `id`, `customer_id`, `starts_on`, `ends_on`, `status`, `is_sample`  
`status` is `active`, `expired`, or `cancelled`.

**amc_contract_devices** — `contract_id`, `device_id`  
Devices covered by an AMC contract.

Reminders are not stored. The overview lists scheduled maintenance, warranty end dates, and AMC end dates that fall within the next 30 days, plus overdue scheduled maintenance and already-ended warranty or AMC cover.

## Phase 3 (created)

**spare_parts** — `id`, `name`, `part_code`, `is_sample`

**price_list_items** — `id`, `product_id`, `unit_price`, `currency`, `effective_from`, `is_sample`

**quotations** — `id`, `customer_id`, `status`, `quoted_on`, `is_sample`  
`status` is `draft`, `sent`, `accepted`, or `declined`.

**quotation_lines** — `id`, `quotation_id`, `product_id`, `quantity`, `unit_price`

**purchase_references** — `id`, `supplier_name`, `reference_code`, `purchased_on`, `spare_part_id`, `is_sample`  
`spare_part_id` is set when the purchase is for a spare part.

**inventory_items** — `id`, `product_id`, `spare_part_id`, `quantity_on_hand`, `is_sample`  
Each row tracks either a product or a spare part.

**device_components** — `id`, `device_id`, `spare_part_id`, `quantity`, `is_sample`  
Records which spare parts are used on which device.

**cost_entries** — `id`, `related_kind`, `related_id`, `amount`, `incurred_on`, `is_sample`  
`related_kind` is `quotation`, `purchase`, `maintenance`, or `device`.

## Phase 4 (created)

**firmware_releases** — `id`, `product_id`, `version`, `released_on`, `is_sample`  
A firmware release belongs to one product.

**firmware_deployments** — `id`, `device_id`, `firmware_release_id`, `deployed_at`, `status`, `is_sample`  
A deployment puts a firmware release on a device of the same product. `status` is `pending`, `deployed`, or `failed`.

**configuration_history** — `id`, `device_id`, `recorded_at`, `config_json`, `is_sample`  
Each row is one recorded configuration for a device. The device page shows the latest row.

**device_readings** — `id`, `device_id`, `recorded_at`, `metric`, `value`, `is_sample`  
Staff can record a reading. A device can also report one through `POST /api/device/readings`.

**monitoring_alerts** — `id`, `device_id`, `raised_at`, `status`, `message`, `is_sample`  
`status` is `open`, `acknowledged`, or `closed`.

Device API integration uses `devices` and `device_readings`. The route checks `DEVICE_API_SECRET` from the environment. The secret is not stored in the database.
