import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { listDevices } from "@/lib/records";

export default async function DevicesPage() {
  const devices = await listDevices();
  return (
    <>
      <PageHeader title="Devices" actionHref="/devices/new" actionLabel="Add device" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {devices.length === 0 ? (
        <p className="muted">No devices yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Serial</th>
              <th>Product</th>
              <th>Customer</th>
              <th>Site</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((device) => (
              <tr key={device.id}>
                <td>
                  <Link href={`/devices/${device.id}`}>{device.serial_number}</Link>
                  <SampleBadge show={device.is_sample} />
                </td>
                <td>
                  {device.product_name} ({device.model_code})
                </td>
                <td>{device.customer_name ?? "—"}</td>
                <td>{device.site_name ?? "—"}</td>
                <td>
                  <StatusBadge value={device.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
