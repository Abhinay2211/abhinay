import { toDatetimeLocal } from "@/lib/form";
import type { DeviceListRow, SiteListRow, SiteVisit } from "@/lib/types";

export function VisitForm({
  action,
  sites,
  devices,
  visit,
  submitLabel,
}: {
  action: (formData: FormData) => void | Promise<void>;
  sites: SiteListRow[];
  devices: DeviceListRow[];
  visit?: SiteVisit;
  submitLabel: string;
}) {
  return (
    <form className="form" action={action}>
      <label>
        Site
        <select name="site_id" required defaultValue={visit?.site_id ?? ""}>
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
        Device
        <select name="device_id" defaultValue={visit?.device_id ?? ""}>
          <option value="">None</option>
          {devices.map((device) => (
            <option key={device.id} value={device.id}>
              {device.serial_number}
              {device.site_name ? ` — ${device.site_name}` : ""}
            </option>
          ))}
        </select>
      </label>
      <label>
        Visited at
        <input
          name="visited_at"
          type="datetime-local"
          required
          defaultValue={visit ? toDatetimeLocal(visit.visited_at) : toDatetimeLocal(new Date())}
        />
      </label>
      <label>
        Purpose
        <input name="purpose" required defaultValue={visit?.purpose ?? ""} />
      </label>
      <label>
        Outcome
        <textarea name="outcome" required defaultValue={visit?.outcome ?? ""} />
      </label>
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
