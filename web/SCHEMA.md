# DeviceData schema

Phase 1 tables are in `migrations/`. Later-phase tables are listed here so the schema can grow without renaming Phase 1 columns. They are not created yet.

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

## Phase 2 — service operations (draft)

- **maintenance_jobs** — `id`, `device_id`, `site_id`, `scheduled_for`, `status`, `summary`
- **site_visits** — `id`, `site_id`, `visited_at`, `purpose`, `outcome`
- **complaints** — `id`, `customer_id`, `site_id`, `device_id`, `title`, `status`, `opened_at`
- **tasks** — `id`, `title`, `status`, `due_at`, `related_kind`, `related_id`
- **warranties** — `id`, `device_id`, `starts_on`, `ends_on`
- **amc_contracts** — `id`, `customer_id`, `starts_on`, `ends_on`, `status`
- **amc_contract_devices** — `contract_id`, `device_id`

## Phase 3 — commercial and inventory (draft)

- **price_list_items** — `id`, `product_id`, `unit_price`, `currency`, `effective_from`
- **quotations** — `id`, `customer_id`, `status`, `quoted_on`
- **quotation_lines** — `id`, `quotation_id`, `product_id`, `quantity`, `unit_price`
- **purchase_references** — `id`, `supplier_name`, `reference_code`, `purchased_on`
- **spare_parts** — `id`, `name`, `part_code`
- **inventory_items** — `id`, `product_id`, `spare_part_id`, `quantity_on_hand`
- **device_components** — `id`, `device_id`, `spare_part_id`, `quantity`
- **cost_entries** — `id`, `related_kind`, `related_id`, `amount`, `incurred_on`

## Phase 4 — technical controls (draft)

- **firmware_releases** — `id`, `product_id`, `version`, `released_on`
- **firmware_deployments** — `id`, `device_id`, `firmware_release_id`, `deployed_at`, `status`
- **configuration_history** — `id`, `device_id`, `recorded_at`, `config_json`
- **device_readings** — `id`, `device_id`, `recorded_at`, `metric`, `value`
- **monitoring_alerts** — `id`, `device_id`, `raised_at`, `status`, `message`

Device API integration is an application concern on top of `devices` and these Phase 4 tables, not a separate Phase 1 table.
