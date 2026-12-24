import { toDatetimeLocal } from "@/lib/form";
import type { Complaint, Customer, DeviceListRow, IncidentListRow, SiteListRow } from "@/lib/types";

export function ComplaintForm({
  action,
  customers,
  sites,
  devices,
  incidents,
  complaint,
  submitLabel,
}: {
  action: (formData: FormData) => void | Promise<void>;
  customers: Customer[];
  sites: SiteListRow[];
  devices: DeviceListRow[];
  incidents: IncidentListRow[];
  complaint?: Complaint;
  submitLabel: string;
}) {
  return (
    <form className="form" action={action}>
      <label>
        Customer
        <select name="customer_id" required defaultValue={complaint?.customer_id ?? ""}>
          <option value="" disabled>
            Select customer
          </option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Site
        <select name="site_id" defaultValue={complaint?.site_id ?? ""}>
          <option value="">None</option>
          {sites.map((site) => (
            <option key={site.id} value={site.id}>
              {site.customer_name} — {site.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Device
        <select name="device_id" defaultValue={complaint?.device_id ?? ""}>
          <option value="">None</option>
          {devices.map((device) => (
            <option key={device.id} value={device.id}>
              {device.serial_number}
            </option>
          ))}
        </select>
      </label>
      <label>
        Related incident
        <select name="incident_id" defaultValue={complaint?.incident_id ?? ""}>
          <option value="">None</option>
          {incidents.map((incident) => (
            <option key={incident.id} value={incident.id}>
              {incident.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        Title
        <input name="title" required defaultValue={complaint?.title ?? ""} />
      </label>
      <label>
        Description
        <textarea name="description" required defaultValue={complaint?.description ?? ""} />
      </label>
      <label>
        Status
        <select name="status" required defaultValue={complaint?.status ?? "open"}>
          <option value="open">Open</option>
          <option value="in_progress">In progress</option>
          <option value="closed">Closed</option>
        </select>
      </label>
      <label>
        Opened at
        <input
          name="opened_at"
          type="datetime-local"
          required
          defaultValue={complaint ? toDatetimeLocal(complaint.opened_at) : toDatetimeLocal(new Date())}
        />
      </label>
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
