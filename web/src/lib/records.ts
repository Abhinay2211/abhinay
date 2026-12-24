import { sql } from "./db";
import { isUuid } from "./form";
import type {
  Customer,
  Device,
  DeviceListRow,
  DeviceStatus,
  Incident,
  IncidentListRow,
  IncidentSeverity,
  IncidentStatus,
  Product,
  Site,
  SiteListRow,
} from "./types";

function emptyToNull(value: string): string | null {
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

export async function listCustomers(): Promise<Customer[]> {
  return sql<Customer>("select * from customers order by name");
}

export async function getCustomer(id: string): Promise<Customer | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<Customer>("select * from customers where id = $1", [id]);
  return rows[0] ?? null;
}

export async function createCustomer(input: {
  name: string;
  contact_name: string;
  contact_email: string;
  contact_phone: string;
}): Promise<string> {
  const rows = await sql<{ id: string }>(
    `insert into customers (name, contact_name, contact_email, contact_phone)
     values ($1, $2, $3, $4) returning id`,
    [input.name.trim(), emptyToNull(input.contact_name), emptyToNull(input.contact_email), emptyToNull(input.contact_phone)],
  );
  return rows[0].id;
}

export async function updateCustomer(
  id: string,
  input: { name: string; contact_name: string; contact_email: string; contact_phone: string },
): Promise<void> {
  await sql(
    `update customers
     set name = $2, contact_name = $3, contact_email = $4, contact_phone = $5
     where id = $1`,
    [id, input.name.trim(), emptyToNull(input.contact_name), emptyToNull(input.contact_email), emptyToNull(input.contact_phone)],
  );
}

export async function listSites(): Promise<SiteListRow[]> {
  return sql<SiteListRow>(
    `select s.*, c.name as customer_name
     from sites s
     join customers c on c.id = s.customer_id
     order by c.name, s.name`,
  );
}

export async function listSitesForCustomer(customerId: string): Promise<Site[]> {
  return sql<Site>("select * from sites where customer_id = $1 order by name", [customerId]);
}

export async function getSite(id: string): Promise<(Site & { customer_name: string }) | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<Site & { customer_name: string }>(
    `select s.*, c.name as customer_name
     from sites s
     join customers c on c.id = s.customer_id
     where s.id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

export async function createSite(input: { customer_id: string; name: string; address: string }): Promise<string> {
  const rows = await sql<{ id: string }>(
    `insert into sites (customer_id, name, address) values ($1, $2, $3) returning id`,
    [input.customer_id, input.name.trim(), input.address.trim()],
  );
  return rows[0].id;
}

export async function updateSite(
  id: string,
  input: { customer_id: string; name: string; address: string },
): Promise<void> {
  await sql(`update sites set customer_id = $2, name = $3, address = $4 where id = $1`, [
    id,
    input.customer_id,
    input.name.trim(),
    input.address.trim(),
  ]);
}

export async function listProducts(): Promise<Product[]> {
  return sql<Product>("select * from products order by name, model_code");
}

export async function getProduct(id: string): Promise<Product | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<Product>("select * from products where id = $1", [id]);
  return rows[0] ?? null;
}

export async function createProduct(input: { name: string; model_code: string }): Promise<string> {
  const rows = await sql<{ id: string }>(
    `insert into products (name, model_code) values ($1, $2) returning id`,
    [input.name.trim(), input.model_code.trim()],
  );
  return rows[0].id;
}

export async function updateProduct(id: string, input: { name: string; model_code: string }): Promise<void> {
  await sql(`update products set name = $2, model_code = $3 where id = $1`, [
    id,
    input.name.trim(),
    input.model_code.trim(),
  ]);
}

export async function listDevices(): Promise<DeviceListRow[]> {
  return sql<DeviceListRow>(
    `select d.*, p.name as product_name, p.model_code, c.name as customer_name, s.name as site_name
     from devices d
     join products p on p.id = d.product_id
     left join customers c on c.id = d.customer_id
     left join sites s on s.id = d.site_id
     order by d.serial_number`,
  );
}

export async function listDevicesForProduct(productId: string): Promise<Device[]> {
  return sql<Device>("select * from devices where product_id = $1 order by serial_number", [productId]);
}

export async function listDevicesForCustomer(customerId: string): Promise<DeviceListRow[]> {
  return sql<DeviceListRow>(
    `select d.*, p.name as product_name, p.model_code, c.name as customer_name, s.name as site_name
     from devices d
     join products p on p.id = d.product_id
     left join customers c on c.id = d.customer_id
     left join sites s on s.id = d.site_id
     where d.customer_id = $1
     order by d.serial_number`,
    [customerId],
  );
}

export async function listDevicesForSite(siteId: string): Promise<DeviceListRow[]> {
  return sql<DeviceListRow>(
    `select d.*, p.name as product_name, p.model_code, c.name as customer_name, s.name as site_name
     from devices d
     join products p on p.id = d.product_id
     left join customers c on c.id = d.customer_id
     left join sites s on s.id = d.site_id
     where d.site_id = $1
     order by d.serial_number`,
    [siteId],
  );
}

export async function getDevice(id: string): Promise<DeviceListRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<DeviceListRow>(
    `select d.*, p.name as product_name, p.model_code, c.name as customer_name, s.name as site_name
     from devices d
     join products p on p.id = d.product_id
     left join customers c on c.id = d.customer_id
     left join sites s on s.id = d.site_id
     where d.id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

async function assertSiteBelongsToCustomer(siteId: string, customerId: string): Promise<void> {
  const rows = await sql<{ id: string }>("select id from sites where id = $1 and customer_id = $2", [
    siteId,
    customerId,
  ]);
  if (rows.length === 0) {
    throw new Error("The selected site does not belong to the selected customer.");
  }
}

function normalizeInstall(
  status: DeviceStatus,
  customerId: string,
  siteId: string,
): { customer_id: string | null; site_id: string | null } {
  const customer = emptyToNull(customerId);
  const site = emptyToNull(siteId);
  if (status === "in_stock") {
    if (customer || site) {
      throw new Error("An in-stock device cannot be assigned to a customer or site.");
    }
    return { customer_id: null, site_id: null };
  }
  if (status === "installed" && (!customer || !site)) {
    throw new Error("An installed device needs a customer and a site.");
  }
  if ((customer && !site) || (!customer && site)) {
    throw new Error("Customer and site must both be set, or both left empty.");
  }
  return { customer_id: customer, site_id: site };
}

export async function createDevice(input: {
  product_id: string;
  serial_number: string;
  customer_id: string;
  site_id: string;
  status: DeviceStatus;
}): Promise<string> {
  const install = normalizeInstall(input.status, input.customer_id, input.site_id);
  if (install.customer_id && install.site_id) {
    await assertSiteBelongsToCustomer(install.site_id, install.customer_id);
  }
  const rows = await sql<{ id: string }>(
    `insert into devices (product_id, serial_number, customer_id, site_id, status)
     values ($1, $2, $3, $4, $5) returning id`,
    [input.product_id, input.serial_number.trim(), install.customer_id, install.site_id, input.status],
  );
  return rows[0].id;
}

export async function updateDevice(
  id: string,
  input: {
    product_id: string;
    serial_number: string;
    customer_id: string;
    site_id: string;
    status: DeviceStatus;
  },
): Promise<void> {
  const install = normalizeInstall(input.status, input.customer_id, input.site_id);
  if (install.customer_id && install.site_id) {
    await assertSiteBelongsToCustomer(install.site_id, install.customer_id);
  }
  await sql(
    `update devices
     set product_id = $2, serial_number = $3, customer_id = $4, site_id = $5, status = $6
     where id = $1`,
    [id, input.product_id, input.serial_number.trim(), install.customer_id, install.site_id, input.status],
  );
}

export async function listIncidents(): Promise<IncidentListRow[]> {
  return sql<IncidentListRow>(
    `select i.*, d.serial_number, s.name as site_name, c.id as customer_id, c.name as customer_name
     from incidents i
     join devices d on d.id = i.device_id
     join sites s on s.id = i.site_id
     join customers c on c.id = s.customer_id
     order by i.reported_at desc`,
  );
}

export async function listIncidentsForDevice(deviceId: string): Promise<Incident[]> {
  return sql<Incident>("select * from incidents where device_id = $1 order by reported_at desc", [deviceId]);
}

export async function listIncidentsForSite(siteId: string): Promise<IncidentListRow[]> {
  return sql<IncidentListRow>(
    `select i.*, d.serial_number, s.name as site_name, c.id as customer_id, c.name as customer_name
     from incidents i
     join devices d on d.id = i.device_id
     join sites s on s.id = i.site_id
     join customers c on c.id = s.customer_id
     where i.site_id = $1
     order by i.reported_at desc`,
    [siteId],
  );
}

export async function getIncident(id: string): Promise<IncidentListRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<IncidentListRow>(
    `select i.*, d.serial_number, s.name as site_name, c.id as customer_id, c.name as customer_name
     from incidents i
     join devices d on d.id = i.device_id
     join sites s on s.id = i.site_id
     join customers c on c.id = s.customer_id
     where i.id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

async function assertIncidentLinks(deviceId: string, siteId: string): Promise<void> {
  const devices = await sql<Device>("select * from devices where id = $1", [deviceId]);
  const device = devices[0];
  if (!device) throw new Error("Device not found.");
  const sites = await sql<Site>("select * from sites where id = $1", [siteId]);
  if (!sites[0]) throw new Error("Site not found.");
  if (device.site_id && device.site_id !== siteId) {
    throw new Error("The incident site must match the device installation site.");
  }
}

export async function createIncident(input: {
  device_id: string;
  site_id: string;
  title: string;
  description: string;
  status: IncidentStatus;
  severity: IncidentSeverity;
  reported_at: string;
}): Promise<string> {
  await assertIncidentLinks(input.device_id, input.site_id);
  const rows = await sql<{ id: string }>(
    `insert into incidents (device_id, site_id, title, description, status, severity, reported_at)
     values ($1, $2, $3, $4, $5, $6, $7) returning id`,
    [
      input.device_id,
      input.site_id,
      input.title.trim(),
      input.description.trim(),
      input.status,
      input.severity,
      input.reported_at,
    ],
  );
  return rows[0].id;
}

export async function updateIncident(
  id: string,
  input: {
    device_id: string;
    site_id: string;
    title: string;
    description: string;
    status: IncidentStatus;
    severity: IncidentSeverity;
    reported_at: string;
  },
): Promise<void> {
  await assertIncidentLinks(input.device_id, input.site_id);
  await sql(
    `update incidents
     set device_id = $2, site_id = $3, title = $4, description = $5, status = $6, severity = $7, reported_at = $8
     where id = $1`,
    [
      id,
      input.device_id,
      input.site_id,
      input.title.trim(),
      input.description.trim(),
      input.status,
      input.severity,
      input.reported_at,
    ],
  );
}

export async function dashboardCounts(): Promise<{
  customers: number;
  sites: number;
  products: number;
  devices: number;
  incidents_open: number;
}> {
  const rows = await sql<{
    customers: string;
    sites: string;
    products: string;
    devices: string;
    incidents_open: string;
  }>(
    `select
       (select count(*) from customers) as customers,
       (select count(*) from sites) as sites,
       (select count(*) from products) as products,
       (select count(*) from devices) as devices,
       (select count(*) from incidents where status <> 'resolved') as incidents_open`,
  );
  const row = rows[0];
  return {
    customers: Number(row.customers),
    sites: Number(row.sites),
    products: Number(row.products),
    devices: Number(row.devices),
    incidents_open: Number(row.incidents_open),
  };
}
