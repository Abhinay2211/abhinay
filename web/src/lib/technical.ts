import { sql } from "./db";
import { isUuid } from "./form";
import type {
  ConfigurationHistoryRow,
  DeviceReadingRow,
  FirmwareDeploymentRow,
  FirmwareDeploymentStatus,
  FirmwareReleaseRow,
  MonitoringAlertRow,
  MonitoringAlertStatus,
} from "./types";

export function isFirmwareDeploymentStatus(value: string): value is FirmwareDeploymentStatus {
  return value === "pending" || value === "deployed" || value === "failed";
}

export function isMonitoringAlertStatus(value: string): value is MonitoringAlertStatus {
  return value === "open" || value === "acknowledged" || value === "closed";
}

const releaseSelect = `
  select f.*, p.name as product_name, p.model_code
  from firmware_releases f
  join products p on p.id = f.product_id
`;

export async function listFirmwareReleases(): Promise<FirmwareReleaseRow[]> {
  return sql<FirmwareReleaseRow>(`${releaseSelect} order by f.released_on desc, p.name`);
}

export async function getFirmwareRelease(id: string): Promise<FirmwareReleaseRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<FirmwareReleaseRow>(`${releaseSelect} where f.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createFirmwareRelease(input: {
  product_id: string;
  version: string;
  released_on: string;
}): Promise<string> {
  const rows = await sql<{ id: string }>(
    `insert into firmware_releases (product_id, version, released_on) values ($1, $2, $3) returning id`,
    [input.product_id, input.version.trim(), input.released_on],
  );
  return rows[0].id;
}

export async function updateFirmwareRelease(
  id: string,
  input: { product_id: string; version: string; released_on: string },
): Promise<void> {
  await sql(`update firmware_releases set product_id = $2, version = $3, released_on = $4 where id = $1`, [
    id,
    input.product_id,
    input.version.trim(),
    input.released_on,
  ]);
}

const deploymentSelect = `
  select d.*, dv.serial_number, f.version, p.name as product_name
  from firmware_deployments d
  join devices dv on dv.id = d.device_id
  join firmware_releases f on f.id = d.firmware_release_id
  join products p on p.id = f.product_id
`;

export async function listFirmwareDeployments(): Promise<FirmwareDeploymentRow[]> {
  return sql<FirmwareDeploymentRow>(`${deploymentSelect} order by d.deployed_at desc`);
}

export async function listDeploymentsForDevice(deviceId: string): Promise<FirmwareDeploymentRow[]> {
  return sql<FirmwareDeploymentRow>(`${deploymentSelect} where d.device_id = $1 order by d.deployed_at desc`, [deviceId]);
}

export async function getCurrentFirmware(deviceId: string): Promise<FirmwareDeploymentRow | null> {
  const rows = await sql<FirmwareDeploymentRow>(
    `${deploymentSelect} where d.device_id = $1 and d.status = 'deployed' order by d.deployed_at desc limit 1`,
    [deviceId],
  );
  return rows[0] ?? null;
}

export async function getFirmwareDeployment(id: string): Promise<FirmwareDeploymentRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<FirmwareDeploymentRow>(`${deploymentSelect} where d.id = $1`, [id]);
  return rows[0] ?? null;
}

async function assertReleaseMatchesDevice(deviceId: string, firmwareReleaseId: string): Promise<void> {
  const devices = await sql<{ product_id: string }>("select product_id from devices where id = $1", [deviceId]);
  if (!devices[0]) throw new Error("Device not found.");
  const releases = await sql<{ product_id: string }>("select product_id from firmware_releases where id = $1", [
    firmwareReleaseId,
  ]);
  if (!releases[0]) throw new Error("Firmware release not found.");
  if (devices[0].product_id !== releases[0].product_id) {
    throw new Error("The firmware release must belong to the device product.");
  }
}

export async function createFirmwareDeployment(input: {
  device_id: string;
  firmware_release_id: string;
  deployed_at: string;
  status: FirmwareDeploymentStatus;
}): Promise<string> {
  if (!isFirmwareDeploymentStatus(input.status)) throw new Error("Deployment status is invalid.");
  await assertReleaseMatchesDevice(input.device_id, input.firmware_release_id);
  const rows = await sql<{ id: string }>(
    `insert into firmware_deployments (device_id, firmware_release_id, deployed_at, status)
     values ($1, $2, $3, $4) returning id`,
    [input.device_id, input.firmware_release_id, input.deployed_at, input.status],
  );
  return rows[0].id;
}

export async function updateFirmwareDeployment(
  id: string,
  input: { device_id: string; firmware_release_id: string; deployed_at: string; status: FirmwareDeploymentStatus },
): Promise<void> {
  if (!isFirmwareDeploymentStatus(input.status)) throw new Error("Deployment status is invalid.");
  await assertReleaseMatchesDevice(input.device_id, input.firmware_release_id);
  await sql(
    `update firmware_deployments
     set device_id = $2, firmware_release_id = $3, deployed_at = $4, status = $5
     where id = $1`,
    [id, input.device_id, input.firmware_release_id, input.deployed_at, input.status],
  );
}

const configSelect = `
  select c.*, d.serial_number
  from configuration_history c
  join devices d on d.id = c.device_id
`;

export async function listConfigurationHistory(): Promise<ConfigurationHistoryRow[]> {
  return sql<ConfigurationHistoryRow>(`${configSelect} order by c.recorded_at desc`);
}

export async function listConfigurationForDevice(deviceId: string): Promise<ConfigurationHistoryRow[]> {
  return sql<ConfigurationHistoryRow>(`${configSelect} where c.device_id = $1 order by c.recorded_at desc`, [deviceId]);
}

export async function getLatestConfiguration(deviceId: string): Promise<ConfigurationHistoryRow | null> {
  const rows = await sql<ConfigurationHistoryRow>(
    `${configSelect} where c.device_id = $1 order by c.recorded_at desc limit 1`,
    [deviceId],
  );
  return rows[0] ?? null;
}

export async function getConfiguration(id: string): Promise<ConfigurationHistoryRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<ConfigurationHistoryRow>(`${configSelect} where c.id = $1`, [id]);
  return rows[0] ?? null;
}

function assertConfigJson(value: string): string {
  const trimmed = value.trim();
  try {
    JSON.parse(trimmed);
  } catch {
    throw new Error("Configuration must be valid JSON.");
  }
  return trimmed;
}

export async function createConfiguration(input: {
  device_id: string;
  recorded_at: string;
  config_json: string;
}): Promise<string> {
  const rows = await sql<{ id: string }>(
    `insert into configuration_history (device_id, recorded_at, config_json) values ($1, $2, $3) returning id`,
    [input.device_id, input.recorded_at, assertConfigJson(input.config_json)],
  );
  return rows[0].id;
}

export async function updateConfiguration(
  id: string,
  input: { device_id: string; recorded_at: string; config_json: string },
): Promise<void> {
  await sql(`update configuration_history set device_id = $2, recorded_at = $3, config_json = $4 where id = $1`, [
    id,
    input.device_id,
    input.recorded_at,
    assertConfigJson(input.config_json),
  ]);
}

const readingSelect = `
  select r.*, d.serial_number
  from device_readings r
  join devices d on d.id = r.device_id
`;

export async function listDeviceReadings(): Promise<DeviceReadingRow[]> {
  return sql<DeviceReadingRow>(`${readingSelect} order by r.recorded_at desc`);
}

export async function listReadingsForDevice(deviceId: string): Promise<DeviceReadingRow[]> {
  return sql<DeviceReadingRow>(`${readingSelect} where r.device_id = $1 order by r.recorded_at desc`, [deviceId]);
}

export async function getDeviceReading(id: string): Promise<DeviceReadingRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<DeviceReadingRow>(`${readingSelect} where r.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createDeviceReading(input: {
  device_id: string;
  recorded_at: string;
  metric: string;
  value: string;
}): Promise<string> {
  const rows = await sql<{ id: string }>(
    `insert into device_readings (device_id, recorded_at, metric, value) values ($1, $2, $3, $4) returning id`,
    [input.device_id, input.recorded_at, input.metric.trim(), input.value.trim()],
  );
  return rows[0].id;
}

export async function updateDeviceReading(
  id: string,
  input: { device_id: string; recorded_at: string; metric: string; value: string },
): Promise<void> {
  await sql(`update device_readings set device_id = $2, recorded_at = $3, metric = $4, value = $5 where id = $1`, [
    id,
    input.device_id,
    input.recorded_at,
    input.metric.trim(),
    input.value.trim(),
  ]);
}

export async function recordDeviceReadingBySerial(input: {
  serial_number: string;
  recorded_at: string;
  metric: string;
  value: string;
}): Promise<string> {
  const devices = await sql<{ id: string }>("select id from devices where serial_number = $1", [input.serial_number.trim()]);
  if (!devices[0]) throw new Error("Device not found.");
  return createDeviceReading({
    device_id: devices[0].id,
    recorded_at: input.recorded_at,
    metric: input.metric,
    value: input.value,
  });
}

const alertSelect = `
  select a.*, d.serial_number
  from monitoring_alerts a
  join devices d on d.id = a.device_id
`;

export async function listMonitoringAlerts(): Promise<MonitoringAlertRow[]> {
  return sql<MonitoringAlertRow>(`${alertSelect} order by a.raised_at desc`);
}

export async function listAlertsForDevice(deviceId: string): Promise<MonitoringAlertRow[]> {
  return sql<MonitoringAlertRow>(`${alertSelect} where a.device_id = $1 order by a.raised_at desc`, [deviceId]);
}

export async function getMonitoringAlert(id: string): Promise<MonitoringAlertRow | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<MonitoringAlertRow>(`${alertSelect} where a.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createMonitoringAlert(input: {
  device_id: string;
  raised_at: string;
  status: MonitoringAlertStatus;
  message: string;
}): Promise<string> {
  if (!isMonitoringAlertStatus(input.status)) throw new Error("Alert status is invalid.");
  const rows = await sql<{ id: string }>(
    `insert into monitoring_alerts (device_id, raised_at, status, message) values ($1, $2, $3, $4) returning id`,
    [input.device_id, input.raised_at, input.status, input.message.trim()],
  );
  return rows[0].id;
}

export async function updateMonitoringAlert(
  id: string,
  input: { device_id: string; raised_at: string; status: MonitoringAlertStatus; message: string },
): Promise<void> {
  if (!isMonitoringAlertStatus(input.status)) throw new Error("Alert status is invalid.");
  await sql(`update monitoring_alerts set device_id = $2, raised_at = $3, status = $4, message = $5 where id = $1`, [
    id,
    input.device_id,
    input.raised_at,
    input.status,
    input.message.trim(),
  ]);
}
