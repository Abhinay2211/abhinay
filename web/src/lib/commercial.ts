import { sql } from "./db";
import { isUuid } from "./form";
import type {
  CostEntry,
  CostRelatedKind,
  DeviceComponentRow,
  InventoryListRow,
  PriceListRow,
  PurchaseListRow,
  QuotationLine,
  QuotationListRow,
  QuotationStatus,
  SparePart,
} from "./types";

function emptyToNull(value: string): string | null {
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

export function isQuotationStatus(value: string): value is QuotationStatus {
  return value === "draft" || value === "sent" || value === "accepted" || value === "declined";
}

export function isCostRelatedKind(value: string): value is CostRelatedKind {
  return value === "quotation" || value === "purchase" || value === "maintenance" || value === "device";
}

export async function listSpareParts(): Promise<SparePart[]> {
  return sql<SparePart>("select * from spare_parts order by name");
}

export async function getSparePart(id: string): Promise<SparePart | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<SparePart>("select * from spare_parts where id = $1", [id]);
  return rows[0] ?? null;
}

export async function createSparePart(input: { name: string; part_code: string }): Promise<string> {
  const rows = await sql<{ id: string }>(
    "insert into spare_parts (name, part_code) values ($1, $2) returning id",
    [input.name.trim(), input.part_code.trim()],
  );
  return rows[0].id;
}

export async function updateSparePart(id: string, input: { name: string; part_code: string }): Promise<void> {
  await sql("update spare_parts set name = $2, part_code = $3 where id = $1", [
    id,
    input.name.trim(),
    input.part_code.trim(),
  ]);
}

const priceSelect = `
  select p.*, pr.name as product_name, pr.model_code
  from price_list_items p
  join products pr on pr.id = p.product_id
`;

export async function listPriceListItems(): Promise<PriceListRow[]> {
  return sql<PriceListRow>(`${priceSelect} order by p.effective_from desc, pr.name`);
}

export async function getPriceListItem(id: string): Promise<PriceListRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<PriceListRow>(`${priceSelect} where p.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createPriceListItem(input: {
  product_id: string;
  unit_price: number;
  currency: string;
  effective_from: string;
}): Promise<string> {
  if (input.unit_price < 0) throw new Error("Unit price cannot be negative.");
  const rows = await sql<{ id: string }>(
    `insert into price_list_items (product_id, unit_price, currency, effective_from)
     values ($1, $2, $3, $4) returning id`,
    [input.product_id, input.unit_price, input.currency.trim().toUpperCase(), input.effective_from],
  );
  return rows[0].id;
}

export async function updatePriceListItem(
  id: string,
  input: { product_id: string; unit_price: number; currency: string; effective_from: string },
): Promise<void> {
  if (input.unit_price < 0) throw new Error("Unit price cannot be negative.");
  await sql(
    `update price_list_items
     set product_id = $2, unit_price = $3, currency = $4, effective_from = $5
     where id = $1`,
    [id, input.product_id, input.unit_price, input.currency.trim().toUpperCase(), input.effective_from],
  );
}

const quotationSelect = `
  select q.*, c.name as customer_name,
         (select count(*) from quotation_lines l where l.quotation_id = q.id) as line_count,
         coalesce((select sum(l.quantity * l.unit_price) from quotation_lines l where l.quotation_id = q.id), 0) as total
  from quotations q
  join customers c on c.id = q.customer_id
`;

export async function listQuotations(): Promise<QuotationListRow[]> {
  return sql<QuotationListRow>(`${quotationSelect} order by q.quoted_on desc`);
}

export async function listQuotationsForCustomer(customerId: string): Promise<QuotationListRow[]> {
  return sql<QuotationListRow>(`${quotationSelect} where q.customer_id = $1 order by q.quoted_on desc`, [customerId]);
}

export async function getQuotation(id: string): Promise<QuotationListRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<QuotationListRow>(`${quotationSelect} where q.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function listQuotationLines(quotationId: string): Promise<QuotationLine[]> {
  return sql<QuotationLine>(
    `select l.*, p.name as product_name, p.model_code
     from quotation_lines l
     join products p on p.id = l.product_id
     where l.quotation_id = $1
     order by p.name`,
    [quotationId],
  );
}

export type QuotationLineInput = { product_id: string; quantity: number; unit_price: number };

function assertLines(lines: QuotationLineInput[]): void {
  if (lines.length === 0) throw new Error("Add at least one quotation line.");
  for (const line of lines) {
    if (!Number.isInteger(line.quantity) || line.quantity <= 0) throw new Error("Line quantity must be a positive whole number.");
    if (line.unit_price < 0) throw new Error("Line unit price cannot be negative.");
  }
}

async function replaceQuotationLines(quotationId: string, lines: QuotationLineInput[]): Promise<void> {
  await sql("delete from quotation_lines where quotation_id = $1", [quotationId]);
  for (const line of lines) {
    await sql(
      `insert into quotation_lines (quotation_id, product_id, quantity, unit_price)
       values ($1, $2, $3, $4)`,
      [quotationId, line.product_id, line.quantity, line.unit_price],
    );
  }
}

export async function createQuotation(input: {
  customer_id: string;
  status: QuotationStatus;
  quoted_on: string;
  lines: QuotationLineInput[];
}): Promise<string> {
  if (!isQuotationStatus(input.status)) throw new Error("Quotation status is invalid.");
  assertLines(input.lines);
  const rows = await sql<{ id: string }>(
    `insert into quotations (customer_id, status, quoted_on) values ($1, $2, $3) returning id`,
    [input.customer_id, input.status, input.quoted_on],
  );
  await replaceQuotationLines(rows[0].id, input.lines);
  return rows[0].id;
}

export async function updateQuotation(
  id: string,
  input: { customer_id: string; status: QuotationStatus; quoted_on: string; lines: QuotationLineInput[] },
): Promise<void> {
  if (!isQuotationStatus(input.status)) throw new Error("Quotation status is invalid.");
  assertLines(input.lines);
  await sql(`update quotations set customer_id = $2, status = $3, quoted_on = $4 where id = $1`, [
    id,
    input.customer_id,
    input.status,
    input.quoted_on,
  ]);
  await replaceQuotationLines(id, input.lines);
}

const purchaseSelect = `
  select p.*, s.name as part_name, s.part_code
  from purchase_references p
  left join spare_parts s on s.id = p.spare_part_id
`;

export async function listPurchases(): Promise<PurchaseListRow[]> {
  return sql<PurchaseListRow>(`${purchaseSelect} order by p.purchased_on desc`);
}

export async function listPurchasesForSparePart(sparePartId: string): Promise<PurchaseListRow[]> {
  return sql<PurchaseListRow>(`${purchaseSelect} where p.spare_part_id = $1 order by p.purchased_on desc`, [sparePartId]);
}

export async function getPurchase(id: string): Promise<PurchaseListRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<PurchaseListRow>(`${purchaseSelect} where p.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createPurchase(input: {
  supplier_name: string;
  reference_code: string;
  purchased_on: string;
  spare_part_id: string;
}): Promise<string> {
  const sparePartId = emptyToNull(input.spare_part_id);
  if (sparePartId) {
    const part = await getSparePart(sparePartId);
    if (!part) throw new Error("Spare part not found.");
  }
  const rows = await sql<{ id: string }>(
    `insert into purchase_references (supplier_name, reference_code, purchased_on, spare_part_id)
     values ($1, $2, $3, $4) returning id`,
    [input.supplier_name.trim(), input.reference_code.trim(), input.purchased_on, sparePartId],
  );
  return rows[0].id;
}

export async function updatePurchase(
  id: string,
  input: { supplier_name: string; reference_code: string; purchased_on: string; spare_part_id: string },
): Promise<void> {
  const sparePartId = emptyToNull(input.spare_part_id);
  if (sparePartId) {
    const part = await getSparePart(sparePartId);
    if (!part) throw new Error("Spare part not found.");
  }
  await sql(
    `update purchase_references
     set supplier_name = $2, reference_code = $3, purchased_on = $4, spare_part_id = $5
     where id = $1`,
    [id, input.supplier_name.trim(), input.reference_code.trim(), input.purchased_on, sparePartId],
  );
}

const inventorySelect = `
  select i.*,
         coalesce(pr.name, sp.name) as item_name,
         coalesce(pr.model_code, sp.part_code) as item_code,
         case when i.product_id is not null then 'product' else 'spare_part' end as item_kind
  from inventory_items i
  left join products pr on pr.id = i.product_id
  left join spare_parts sp on sp.id = i.spare_part_id
`;

export async function listInventory(): Promise<InventoryListRow[]> {
  return sql<InventoryListRow>(`${inventorySelect} order by item_kind, item_name`);
}

export async function getInventoryItem(id: string): Promise<InventoryListRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<InventoryListRow>(`${inventorySelect} where i.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createInventoryItem(input: {
  item_kind: string;
  product_id: string;
  spare_part_id: string;
  quantity_on_hand: number;
}): Promise<string> {
  if (!Number.isInteger(input.quantity_on_hand) || input.quantity_on_hand < 0) {
    throw new Error("Quantity on hand must be a whole number of zero or more.");
  }
  const productId = input.item_kind === "product" ? emptyToNull(input.product_id) : null;
  const sparePartId = input.item_kind === "spare_part" ? emptyToNull(input.spare_part_id) : null;
  if (!productId && !sparePartId) throw new Error("Select a product or a spare part.");
  const rows = await sql<{ id: string }>(
    `insert into inventory_items (product_id, spare_part_id, quantity_on_hand)
     values ($1, $2, $3) returning id`,
    [productId, sparePartId, input.quantity_on_hand],
  );
  return rows[0].id;
}

export async function updateInventoryItem(
  id: string,
  input: { item_kind: string; product_id: string; spare_part_id: string; quantity_on_hand: number },
): Promise<void> {
  if (!Number.isInteger(input.quantity_on_hand) || input.quantity_on_hand < 0) {
    throw new Error("Quantity on hand must be a whole number of zero or more.");
  }
  const productId = input.item_kind === "product" ? emptyToNull(input.product_id) : null;
  const sparePartId = input.item_kind === "spare_part" ? emptyToNull(input.spare_part_id) : null;
  if (!productId && !sparePartId) throw new Error("Select a product or a spare part.");
  await sql(
    `update inventory_items set product_id = $2, spare_part_id = $3, quantity_on_hand = $4 where id = $1`,
    [id, productId, sparePartId, input.quantity_on_hand],
  );
}

const componentSelect = `
  select c.*, d.serial_number, s.name as part_name, s.part_code
  from device_components c
  join devices d on d.id = c.device_id
  join spare_parts s on s.id = c.spare_part_id
`;

export async function listDeviceComponents(): Promise<DeviceComponentRow[]> {
  return sql<DeviceComponentRow>(`${componentSelect} order by d.serial_number, s.name`);
}

export async function listComponentsForDevice(deviceId: string): Promise<DeviceComponentRow[]> {
  return sql<DeviceComponentRow>(`${componentSelect} where c.device_id = $1 order by s.name`, [deviceId]);
}

export async function listComponentsForSparePart(sparePartId: string): Promise<DeviceComponentRow[]> {
  return sql<DeviceComponentRow>(`${componentSelect} where c.spare_part_id = $1 order by d.serial_number`, [sparePartId]);
}

export async function getDeviceComponent(id: string): Promise<DeviceComponentRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<DeviceComponentRow>(`${componentSelect} where c.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createDeviceComponent(input: {
  device_id: string;
  spare_part_id: string;
  quantity: number;
}): Promise<string> {
  if (!Number.isInteger(input.quantity) || input.quantity <= 0) {
    throw new Error("Quantity must be a positive whole number.");
  }
  const rows = await sql<{ id: string }>(
    `insert into device_components (device_id, spare_part_id, quantity) values ($1, $2, $3) returning id`,
    [input.device_id, input.spare_part_id, input.quantity],
  );
  return rows[0].id;
}

export async function updateDeviceComponent(
  id: string,
  input: { device_id: string; spare_part_id: string; quantity: number },
): Promise<void> {
  if (!Number.isInteger(input.quantity) || input.quantity <= 0) {
    throw new Error("Quantity must be a positive whole number.");
  }
  await sql(`update device_components set device_id = $2, spare_part_id = $3, quantity = $4 where id = $1`, [
    id,
    input.device_id,
    input.spare_part_id,
    input.quantity,
  ]);
}

export async function listCostEntries(): Promise<CostEntry[]> {
  return sql<CostEntry>("select * from cost_entries order by incurred_on desc");
}

export async function listCostsForRelated(kind: CostRelatedKind, relatedId: string): Promise<CostEntry[]> {
  return sql<CostEntry>(
    "select * from cost_entries where related_kind = $1 and related_id = $2 order by incurred_on desc",
    [kind, relatedId],
  );
}

export async function getCostEntry(id: string): Promise<CostEntry | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<CostEntry>("select * from cost_entries where id = $1", [id]);
  return rows[0] ?? null;
}

async function assertCostRelated(kind: CostRelatedKind, relatedId: string): Promise<void> {
  const table =
    kind === "quotation"
      ? "quotations"
      : kind === "purchase"
        ? "purchase_references"
        : kind === "maintenance"
          ? "maintenance_jobs"
          : "devices";
  const rows = await sql<{ id: string }>(`select id from ${table} where id = $1`, [relatedId]);
  if (!rows[0]) throw new Error("Related record not found.");
}

export async function createCostEntry(input: {
  related_kind: CostRelatedKind;
  related_id: string;
  amount: number;
  incurred_on: string;
}): Promise<string> {
  if (!isCostRelatedKind(input.related_kind)) throw new Error("Cost related record is invalid.");
  if (input.amount < 0) throw new Error("Amount cannot be negative.");
  await assertCostRelated(input.related_kind, input.related_id);
  const rows = await sql<{ id: string }>(
    `insert into cost_entries (related_kind, related_id, amount, incurred_on)
     values ($1, $2, $3, $4) returning id`,
    [input.related_kind, input.related_id, input.amount, input.incurred_on],
  );
  return rows[0].id;
}

export async function updateCostEntry(
  id: string,
  input: { related_kind: CostRelatedKind; related_id: string; amount: number; incurred_on: string },
): Promise<void> {
  if (!isCostRelatedKind(input.related_kind)) throw new Error("Cost related record is invalid.");
  if (input.amount < 0) throw new Error("Amount cannot be negative.");
  await assertCostRelated(input.related_kind, input.related_id);
  await sql(
    `update cost_entries set related_kind = $2, related_id = $3, amount = $4, incurred_on = $5 where id = $1`,
    [id, input.related_kind, input.related_id, input.amount, input.incurred_on],
  );
}

export function costHref(kind: CostRelatedKind, id: string): string {
  const paths: Record<CostRelatedKind, string> = {
    quotation: "/quotations",
    purchase: "/purchases",
    maintenance: "/maintenance",
    device: "/devices",
  };
  return `${paths[kind]}/${id}`;
}

export async function listCostRelatedOptions(): Promise<{ kind: CostRelatedKind; id: string; label: string }[]> {
  const [quotations, purchases, maintenance, devices] = await Promise.all([
    listQuotations(),
    listPurchases(),
    sql<{ id: string; summary: string }>("select id, summary from maintenance_jobs order by scheduled_for desc"),
    sql<{ id: string; serial_number: string }>("select id, serial_number from devices order by serial_number"),
  ]);
  return [
    ...quotations.map((row) => ({
      kind: "quotation" as const,
      id: row.id,
      label: `Quotation: ${row.customer_name} ${String(row.quoted_on).slice(0, 10)}`,
    })),
    ...purchases.map((row) => ({ kind: "purchase" as const, id: row.id, label: `Purchase: ${row.reference_code}` })),
    ...maintenance.map((row) => ({ kind: "maintenance" as const, id: row.id, label: `Maintenance: ${row.summary}` })),
    ...devices.map((row) => ({ kind: "device" as const, id: row.id, label: `Device: ${row.serial_number}` })),
  ];
}
