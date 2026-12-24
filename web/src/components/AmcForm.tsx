import { toDateInput } from "@/lib/form";
import type { AmcContract, Customer, DeviceListRow } from "@/lib/types";

export function AmcForm({
  action,
  customers,
  devices,
  contract,
  selectedDeviceIds,
  submitLabel,
}: {
  action: (formData: FormData) => void | Promise<void>;
  customers: Customer[];
  devices: DeviceListRow[];
  contract?: AmcContract;
  selectedDeviceIds?: string[];
  submitLabel: string;
}) {
  const selected = new Set(selectedDeviceIds ?? []);
  return (
    <form className="form" action={action}>
      <label>
        Customer
        <select name="customer_id" required defaultValue={contract?.customer_id ?? ""}>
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
        Starts on
        <input name="starts_on" type="date" required defaultValue={contract ? toDateInput(contract.starts_on) : ""} />
      </label>
      <label>
        Ends on
        <input name="ends_on" type="date" required defaultValue={contract ? toDateInput(contract.ends_on) : ""} />
      </label>
      <label>
        Status
        <select name="status" required defaultValue={contract?.status ?? "active"}>
          <option value="active">Active</option>
          <option value="expired">Expired</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </label>
      <div>
        <p>Covered devices</p>
        <div className="checkbox-list">
          {devices
            .filter((device) => device.customer_id)
            .map((device) => (
              <label key={device.id}>
                <input
                  type="checkbox"
                  name="device_ids"
                  value={device.id}
                  defaultChecked={selected.has(device.id)}
                />
                {device.customer_name} — {device.serial_number}
              </label>
            ))}
        </div>
      </div>
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
