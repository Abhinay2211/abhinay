import { toDatetimeLocal } from "@/lib/form";
import type { DeviceListRow, IncidentListRow, MaintenanceJob, SiteListRow } from "@/lib/types";

export function MaintenanceForm({
  action,
  devices,
  sites,
  incidents,
  job,
  submitLabel,
}: {
  action: (formData: FormData) => void | Promise<void>;
  devices: DeviceListRow[];
  sites: SiteListRow[];
  incidents: IncidentListRow[];
  job?: MaintenanceJob;
  submitLabel: string;
}) {
  return (
    <form className="form" action={action}>
      <label>
        Device
        <select name="device_id" required defaultValue={job?.device_id ?? ""}>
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
        <select name="site_id" required defaultValue={job?.site_id ?? ""}>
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
        Related incident
        <select name="incident_id" defaultValue={job?.incident_id ?? ""}>
          <option value="">None</option>
          {incidents.map((incident) => (
            <option key={incident.id} value={incident.id}>
              {incident.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        Scheduled for
        <input
          name="scheduled_for"
          type="datetime-local"
          required
          defaultValue={job ? toDatetimeLocal(job.scheduled_for) : ""}
        />
      </label>
      <label>
        Status
        <select name="status" required defaultValue={job?.status ?? "scheduled"}>
          <option value="scheduled">Scheduled</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </label>
      <label>
        Summary
        <textarea name="summary" required defaultValue={job?.summary ?? ""} />
      </label>
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
