import { sql } from "./db";
import { isUuid } from "./form";
import type {
  AmcListRow,
  AmcStatus,
  ComplaintListRow,
  ComplaintStatus,
  Device,
  MaintenanceListRow,
  MaintenanceStatus,
  Reminder,
  Site,
  SiteVisitListRow,
  Task,
  TaskRelatedKind,
  TaskStatus,
  WarrantyListRow,
} from "./types";

function emptyToNull(value: string): string | null {
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

async function getDevice(id: string): Promise<Device | null> {
  const rows = await sql<Device>("select * from devices where id = $1", [id]);
  return rows[0] ?? null;
}

async function assertDeviceAtSite(deviceId: string, siteId: string): Promise<Device> {
  const device = await getDevice(deviceId);
  if (!device) throw new Error("Device not found.");
  if (device.site_id && device.site_id !== siteId) {
    throw new Error("The selected site must match the device installation site.");
  }
  const sites = await sql<Site>("select * from sites where id = $1", [siteId]);
  if (!sites[0]) throw new Error("Site not found.");
  return device;
}

async function assertOptionalIncident(incidentId: string | null, deviceId?: string | null): Promise<void> {
  if (!incidentId) return;
  const rows = await sql<{ id: string; device_id: string }>("select id, device_id from incidents where id = $1", [
    incidentId,
  ]);
  if (!rows[0]) throw new Error("Incident not found.");
  if (deviceId && rows[0].device_id !== deviceId) {
    throw new Error("The selected incident does not belong to the selected device.");
  }
}

const maintenanceSelect = `
  select m.*, d.serial_number, s.name as site_name, i.title as incident_title
  from maintenance_jobs m
  join devices d on d.id = m.device_id
  join sites s on s.id = m.site_id
  left join incidents i on i.id = m.incident_id
`;

export async function listMaintenance(): Promise<MaintenanceListRow[]> {
  return sql<MaintenanceListRow>(`${maintenanceSelect} order by m.scheduled_for desc`);
}

export async function listMaintenanceForDevice(deviceId: string): Promise<MaintenanceListRow[]> {
  return sql<MaintenanceListRow>(`${maintenanceSelect} where m.device_id = $1 order by m.scheduled_for desc`, [deviceId]);
}

export async function listMaintenanceForSite(siteId: string): Promise<MaintenanceListRow[]> {
  return sql<MaintenanceListRow>(`${maintenanceSelect} where m.site_id = $1 order by m.scheduled_for desc`, [siteId]);
}

export async function getMaintenance(id: string): Promise<MaintenanceListRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<MaintenanceListRow>(`${maintenanceSelect} where m.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createMaintenance(input: {
  device_id: string;
  site_id: string;
  incident_id: string;
  scheduled_for: string;
  status: MaintenanceStatus;
  summary: string;
}): Promise<string> {
  await assertDeviceAtSite(input.device_id, input.site_id);
  const incidentId = emptyToNull(input.incident_id);
  await assertOptionalIncident(incidentId, input.device_id);
  const rows = await sql<{ id: string }>(
    `insert into maintenance_jobs (device_id, site_id, incident_id, scheduled_for, status, summary)
     values ($1, $2, $3, $4, $5, $6) returning id`,
    [input.device_id, input.site_id, incidentId, input.scheduled_for, input.status, input.summary.trim()],
  );
  return rows[0].id;
}

export async function updateMaintenance(
  id: string,
  input: {
    device_id: string;
    site_id: string;
    incident_id: string;
    scheduled_for: string;
    status: MaintenanceStatus;
    summary: string;
  },
): Promise<void> {
  await assertDeviceAtSite(input.device_id, input.site_id);
  const incidentId = emptyToNull(input.incident_id);
  await assertOptionalIncident(incidentId, input.device_id);
  await sql(
    `update maintenance_jobs
     set device_id = $2, site_id = $3, incident_id = $4, scheduled_for = $5, status = $6, summary = $7
     where id = $1`,
    [id, input.device_id, input.site_id, incidentId, input.scheduled_for, input.status, input.summary.trim()],
  );
}

const visitSelect = `
  select v.*, s.name as site_name, d.serial_number
  from site_visits v
  join sites s on s.id = v.site_id
  left join devices d on d.id = v.device_id
`;

export async function listSiteVisits(): Promise<SiteVisitListRow[]> {
  return sql<SiteVisitListRow>(`${visitSelect} order by v.visited_at desc`);
}

export async function listSiteVisitsForSite(siteId: string): Promise<SiteVisitListRow[]> {
  return sql<SiteVisitListRow>(`${visitSelect} where v.site_id = $1 order by v.visited_at desc`, [siteId]);
}

export async function listSiteVisitsForDevice(deviceId: string): Promise<SiteVisitListRow[]> {
  return sql<SiteVisitListRow>(`${visitSelect} where v.device_id = $1 order by v.visited_at desc`, [deviceId]);
}

export async function getSiteVisit(id: string): Promise<SiteVisitListRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<SiteVisitListRow>(`${visitSelect} where v.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createSiteVisit(input: {
  site_id: string;
  device_id: string;
  visited_at: string;
  purpose: string;
  outcome: string;
}): Promise<string> {
  const deviceId = emptyToNull(input.device_id);
  if (deviceId) await assertDeviceAtSite(deviceId, input.site_id);
  else {
    const sites = await sql<Site>("select * from sites where id = $1", [input.site_id]);
    if (!sites[0]) throw new Error("Site not found.");
  }
  const rows = await sql<{ id: string }>(
    `insert into site_visits (site_id, device_id, visited_at, purpose, outcome)
     values ($1, $2, $3, $4, $5) returning id`,
    [input.site_id, deviceId, input.visited_at, input.purpose.trim(), input.outcome.trim()],
  );
  return rows[0].id;
}

export async function updateSiteVisit(
  id: string,
  input: { site_id: string; device_id: string; visited_at: string; purpose: string; outcome: string },
): Promise<void> {
  const deviceId = emptyToNull(input.device_id);
  if (deviceId) await assertDeviceAtSite(deviceId, input.site_id);
  await sql(
    `update site_visits set site_id = $2, device_id = $3, visited_at = $4, purpose = $5, outcome = $6 where id = $1`,
    [id, input.site_id, deviceId, input.visited_at, input.purpose.trim(), input.outcome.trim()],
  );
}

const complaintSelect = `
  select c.*, cu.name as customer_name, s.name as site_name, d.serial_number, i.title as incident_title
  from complaints c
  join customers cu on cu.id = c.customer_id
  left join sites s on s.id = c.site_id
  left join devices d on d.id = c.device_id
  left join incidents i on i.id = c.incident_id
`;

export async function listComplaints(): Promise<ComplaintListRow[]> {
  return sql<ComplaintListRow>(`${complaintSelect} order by c.opened_at desc`);
}

export async function listComplaintsForDevice(deviceId: string): Promise<ComplaintListRow[]> {
  return sql<ComplaintListRow>(`${complaintSelect} where c.device_id = $1 order by c.opened_at desc`, [deviceId]);
}

export async function listComplaintsForSite(siteId: string): Promise<ComplaintListRow[]> {
  return sql<ComplaintListRow>(`${complaintSelect} where c.site_id = $1 order by c.opened_at desc`, [siteId]);
}

export async function getComplaint(id: string): Promise<ComplaintListRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<ComplaintListRow>(`${complaintSelect} where c.id = $1`, [id]);
  return rows[0] ?? null;
}

async function assertComplaintLinks(input: {
  customer_id: string;
  site_id: string | null;
  device_id: string | null;
  incident_id: string | null;
}): Promise<void> {
  if (input.site_id) {
    const sites = await sql<Site>("select * from sites where id = $1 and customer_id = $2", [
      input.site_id,
      input.customer_id,
    ]);
    if (!sites[0]) throw new Error("The selected site does not belong to the selected customer.");
  }
  if (input.device_id) {
    const device = await getDevice(input.device_id);
    if (!device) throw new Error("Device not found.");
    if (device.customer_id && device.customer_id !== input.customer_id) {
      throw new Error("The selected device does not belong to the selected customer.");
    }
    if (input.site_id && device.site_id && device.site_id !== input.site_id) {
      throw new Error("The selected device is not installed at the selected site.");
    }
  }
  await assertOptionalIncident(input.incident_id, input.device_id);
}

export async function createComplaint(input: {
  customer_id: string;
  site_id: string;
  device_id: string;
  incident_id: string;
  title: string;
  description: string;
  status: ComplaintStatus;
  opened_at: string;
}): Promise<string> {
  const links = {
    customer_id: input.customer_id,
    site_id: emptyToNull(input.site_id),
    device_id: emptyToNull(input.device_id),
    incident_id: emptyToNull(input.incident_id),
  };
  await assertComplaintLinks(links);
  const rows = await sql<{ id: string }>(
    `insert into complaints (customer_id, site_id, device_id, incident_id, title, description, status, opened_at)
     values ($1, $2, $3, $4, $5, $6, $7, $8) returning id`,
    [
      links.customer_id,
      links.site_id,
      links.device_id,
      links.incident_id,
      input.title.trim(),
      input.description.trim(),
      input.status,
      input.opened_at,
    ],
  );
  return rows[0].id;
}

export async function updateComplaint(
  id: string,
  input: {
    customer_id: string;
    site_id: string;
    device_id: string;
    incident_id: string;
    title: string;
    description: string;
    status: ComplaintStatus;
    opened_at: string;
  },
): Promise<void> {
  const links = {
    customer_id: input.customer_id,
    site_id: emptyToNull(input.site_id),
    device_id: emptyToNull(input.device_id),
    incident_id: emptyToNull(input.incident_id),
  };
  await assertComplaintLinks(links);
  await sql(
    `update complaints
     set customer_id = $2, site_id = $3, device_id = $4, incident_id = $5, title = $6, description = $7, status = $8, opened_at = $9
     where id = $1`,
    [
      id,
      links.customer_id,
      links.site_id,
      links.device_id,
      links.incident_id,
      input.title.trim(),
      input.description.trim(),
      input.status,
      input.opened_at,
    ],
  );
}

export async function listWarranties(): Promise<WarrantyListRow[]> {
  return sql<WarrantyListRow>(
    `select w.*, d.serial_number from warranties w join devices d on d.id = w.device_id order by w.ends_on`,
  );
}

export async function listWarrantiesForDevice(deviceId: string): Promise<WarrantyListRow[]> {
  return sql<WarrantyListRow>(
    `select w.*, d.serial_number from warranties w join devices d on d.id = w.device_id where w.device_id = $1 order by w.ends_on desc`,
    [deviceId],
  );
}

export async function getWarranty(id: string): Promise<WarrantyListRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<WarrantyListRow>(
    `select w.*, d.serial_number from warranties w join devices d on d.id = w.device_id where w.id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

function assertDateRange(startsOn: string, endsOn: string): void {
  if (endsOn < startsOn) throw new Error("End date must be on or after the start date.");
}

export async function createWarranty(input: { device_id: string; starts_on: string; ends_on: string }): Promise<string> {
  assertDateRange(input.starts_on, input.ends_on);
  const device = await getDevice(input.device_id);
  if (!device) throw new Error("Device not found.");
  const rows = await sql<{ id: string }>(
    `insert into warranties (device_id, starts_on, ends_on) values ($1, $2, $3) returning id`,
    [input.device_id, input.starts_on, input.ends_on],
  );
  return rows[0].id;
}

export async function updateWarranty(
  id: string,
  input: { device_id: string; starts_on: string; ends_on: string },
): Promise<void> {
  assertDateRange(input.starts_on, input.ends_on);
  await sql(`update warranties set device_id = $2, starts_on = $3, ends_on = $4 where id = $1`, [
    id,
    input.device_id,
    input.starts_on,
    input.ends_on,
  ]);
}

export async function listAmcContracts(): Promise<AmcListRow[]> {
  return sql<AmcListRow>(
    `select a.*, c.name as customer_name,
            (select count(*) from amc_contract_devices d where d.contract_id = a.id) as device_count
     from amc_contracts a
     join customers c on c.id = a.customer_id
     order by a.ends_on`,
  );
}

export async function getAmcContract(id: string): Promise<(AmcListRow & { device_ids: string[] }) | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<AmcListRow>(
    `select a.*, c.name as customer_name,
            (select count(*) from amc_contract_devices d where d.contract_id = a.id) as device_count
     from amc_contracts a
     join customers c on c.id = a.customer_id
     where a.id = $1`,
    [id],
  );
  if (!rows[0]) return null;
  const devices = await sql<{ device_id: string }>("select device_id from amc_contract_devices where contract_id = $1", [
    id,
  ]);
  return { ...rows[0], device_ids: devices.map((row) => row.device_id) };
}

export async function listAmcForDevice(deviceId: string): Promise<AmcListRow[]> {
  return sql<AmcListRow>(
    `select a.*, c.name as customer_name,
            (select count(*) from amc_contract_devices d where d.contract_id = a.id) as device_count
     from amc_contracts a
     join customers c on c.id = a.customer_id
     join amc_contract_devices ad on ad.contract_id = a.id
     where ad.device_id = $1
     order by a.ends_on desc`,
    [deviceId],
  );
}

async function replaceAmcDevices(contractId: string, customerId: string, deviceIds: string[]): Promise<void> {
  await sql("delete from amc_contract_devices where contract_id = $1", [contractId]);
  for (const deviceId of deviceIds) {
    const device = await getDevice(deviceId);
    if (!device) throw new Error("Device not found.");
    if (device.customer_id !== customerId) {
      throw new Error("AMC devices must belong to the contract customer.");
    }
    await sql("insert into amc_contract_devices (contract_id, device_id) values ($1, $2)", [contractId, deviceId]);
  }
}

export async function createAmcContract(input: {
  customer_id: string;
  starts_on: string;
  ends_on: string;
  status: AmcStatus;
  device_ids: string[];
}): Promise<string> {
  assertDateRange(input.starts_on, input.ends_on);
  const rows = await sql<{ id: string }>(
    `insert into amc_contracts (customer_id, starts_on, ends_on, status) values ($1, $2, $3, $4) returning id`,
    [input.customer_id, input.starts_on, input.ends_on, input.status],
  );
  await replaceAmcDevices(rows[0].id, input.customer_id, input.device_ids);
  return rows[0].id;
}

export async function updateAmcContract(
  id: string,
  input: { customer_id: string; starts_on: string; ends_on: string; status: AmcStatus; device_ids: string[] },
): Promise<void> {
  assertDateRange(input.starts_on, input.ends_on);
  await sql(`update amc_contracts set customer_id = $2, starts_on = $3, ends_on = $4, status = $5 where id = $1`, [
    id,
    input.customer_id,
    input.starts_on,
    input.ends_on,
    input.status,
  ]);
  await replaceAmcDevices(id, input.customer_id, input.device_ids);
}

export async function listTasks(): Promise<Task[]> {
  return sql<Task>("select * from tasks order by due_at");
}

export async function listTasksForRelated(kind: TaskRelatedKind, relatedId: string): Promise<Task[]> {
  return sql<Task>("select * from tasks where related_kind = $1 and related_id = $2 order by due_at", [kind, relatedId]);
}

export async function getTask(id: string): Promise<Task | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<Task>("select * from tasks where id = $1", [id]);
  return rows[0] ?? null;
}

const relatedKinds: TaskRelatedKind[] = ["maintenance", "site_visit", "complaint", "incident", "warranty", "amc"];

export function isTaskRelatedKind(value: string): value is TaskRelatedKind {
  return relatedKinds.includes(value as TaskRelatedKind);
}

async function assertRelatedRecord(kind: TaskRelatedKind, relatedId: string): Promise<void> {
  if (!isTaskRelatedKind(kind)) throw new Error("Unknown related record type.");
  const table: Record<TaskRelatedKind, string> = {
    maintenance: "maintenance_jobs",
    site_visit: "site_visits",
    complaint: "complaints",
    incident: "incidents",
    warranty: "warranties",
    amc: "amc_contracts",
  };
  const rows = await sql<{ id: string }>(`select id from ${table[kind]} where id = $1`, [relatedId]);
  if (!rows[0]) throw new Error("The related service record was not found.");
}

export async function createTask(input: {
  title: string;
  status: TaskStatus;
  due_at: string;
  related_kind: TaskRelatedKind;
  related_id: string;
}): Promise<string> {
  await assertRelatedRecord(input.related_kind, input.related_id);
  const rows = await sql<{ id: string }>(
    `insert into tasks (title, status, due_at, related_kind, related_id) values ($1, $2, $3, $4, $5) returning id`,
    [input.title.trim(), input.status, input.due_at, input.related_kind, input.related_id],
  );
  return rows[0].id;
}

export async function updateTask(
  id: string,
  input: { title: string; status: TaskStatus; due_at: string; related_kind: TaskRelatedKind; related_id: string },
): Promise<void> {
  await assertRelatedRecord(input.related_kind, input.related_id);
  await sql(`update tasks set title = $2, status = $3, due_at = $4, related_kind = $5, related_id = $6 where id = $1`, [
    id,
    input.title.trim(),
    input.status,
    input.due_at,
    input.related_kind,
    input.related_id,
  ]);
}

export function relatedHref(kind: TaskRelatedKind, id: string): string {
  const paths: Record<TaskRelatedKind, string> = {
    maintenance: "/maintenance",
    site_visit: "/visits",
    complaint: "/complaints",
    incident: "/incidents",
    warranty: "/warranties",
    amc: "/amc",
  };
  return `${paths[kind]}/${id}`;
}

export async function listReminders(): Promise<Reminder[]> {
  const rows = await sql<{
    kind: Reminder["kind"];
    id: string;
    title: string;
    due_on: string | Date;
    is_sample: boolean;
    overdue: boolean;
  }>(
    `select * from (
       select 'maintenance'::text as kind, m.id, m.summary as title, m.scheduled_for as due_on, m.is_sample,
              m.scheduled_for < now() as overdue
       from maintenance_jobs m
       where m.status = 'scheduled' and m.scheduled_for < now() + interval '30 days'
       union all
       select 'warranty', w.id, 'Warranty ends for ' || d.serial_number, w.ends_on::timestamptz, w.is_sample,
              w.ends_on < current_date
       from warranties w
       join devices d on d.id = w.device_id
       where w.ends_on <= current_date + 30
       union all
       select 'amc', a.id, 'AMC ends for ' || c.name, a.ends_on::timestamptz, a.is_sample,
              a.ends_on < current_date
       from amc_contracts a
       join customers c on c.id = a.customer_id
       where a.status = 'active' and a.ends_on <= current_date + 30
     ) reminders
     order by due_on`,
  );
  return rows.map((row) => ({
    ...row,
    href: row.kind === "maintenance" ? `/maintenance/${row.id}` : row.kind === "warranty" ? `/warranties/${row.id}` : `/amc/${row.id}`,
  }));
}

export async function listRelatedOptions(): Promise<{ kind: TaskRelatedKind; id: string; label: string }[]> {
  const [maintenance, visits, complaints, incidents, warranties, amc] = await Promise.all([
    listMaintenance(),
    listSiteVisits(),
    listComplaints(),
    sql<{ id: string; title: string }>("select id, title from incidents order by reported_at desc"),
    listWarranties(),
    listAmcContracts(),
  ]);
  return [
    ...maintenance.map((row) => ({ kind: "maintenance" as const, id: row.id, label: `Maintenance: ${row.summary}` })),
    ...visits.map((row) => ({ kind: "site_visit" as const, id: row.id, label: `Visit: ${row.purpose}` })),
    ...complaints.map((row) => ({ kind: "complaint" as const, id: row.id, label: `Complaint: ${row.title}` })),
    ...incidents.map((row) => ({ kind: "incident" as const, id: row.id, label: `Incident: ${row.title}` })),
    ...warranties.map((row) => ({ kind: "warranty" as const, id: row.id, label: `Warranty: ${row.serial_number}` })),
    ...amc.map((row) => ({ kind: "amc" as const, id: row.id, label: `AMC: ${row.customer_name}` })),
  ];
}
