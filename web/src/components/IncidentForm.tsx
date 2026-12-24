import { toDatetimeLocal } from "@/lib/form";
import type { DeviceListRow, Incident, SiteListRow } from "@/lib/types";

export function IncidentForm({
  action,
  devices,
  sites,
  incident,
  submitLabel,
}: {
  action: (formData: FormData) => void | Promise<void>;
  devices: DeviceListRow[];
  sites: SiteListRow[];
  incident?: Incident;
  submitLabel: string;
}) {
  const defaultReported = incident ? toDatetimeLocal(incident.reported_at) : toDatetimeLocal(new Date());
  return (
    <form className="form" action={action}>
      <label>
        Device
        <select name="device_id" required defaultValue={incident?.device_id ?? ""}>
          <option value="" disabled>
            Select device
          </option>
          {devices.map((device) => (
            <option key={device.id} value={device.id}>
              {device.serial_number}
              {device.site_name ? ` — ${device.site_name}` : ""}
            </option>
          ))}
        </select>
      </label>
      <label>
        Site
        <select name="site_id" required defaultValue={incident?.site_id ?? ""}>
          <option value="" disabled>
            Select site
          </option>
          {sites.map((site) => (
            <option key={site.id} value={site.id}>
              {site.customer_name} — {site.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Title
        <input name="title" required defaultValue={incident?.title ?? ""} />
      </label>
      <label>
        Description
        <textarea name="description" required defaultValue={incident?.description ?? ""} />
      </label>
      <label>
        Status
        <select name="status" required defaultValue={incident?.status ?? "open"}>
          <option value="open">Open</option>
          <option value="investigating">Investigating</option>
          <option value="resolved">Resolved</option>
        </select>
      </label>
      <label>
        Severity
        <select name="severity" required defaultValue={incident?.severity ?? "medium"}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
      <label>
        Reported at
        <input name="reported_at" type="datetime-local" required defaultValue={defaultReported} />
      </label>
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
