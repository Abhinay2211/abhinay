import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { getDevice, listIncidentsForDevice } from "@/lib/records";

export default async function DeviceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const device = await getDevice(id);
  if (!device) notFound();
  const incidents = await listIncidentsForDevice(id);

  return (
    <>
      <div className="page-header">
        <h1>
          {device.serial_number}
          <SampleBadge show={device.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/devices/${device.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/devices">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Product</span>
          <Link href={`/products/${device.product_id}`}>
            {device.product_name} ({device.model_code})
          </Link>
        </div>
        <div>
          <span className="muted">Status</span>
          <StatusBadge value={device.status} />
        </div>
        <div>
          <span className="muted">Customer</span>
          {device.customer_id ? (
            <Link href={`/customers/${device.customer_id}`}>{device.customer_name}</Link>
          ) : (
            <span>—</span>
          )}
        </div>
        <div>
          <span className="muted">Site</span>
          {device.site_id ? <Link href={`/sites/${device.site_id}`}>{device.site_name}</Link> : <span>—</span>}
        </div>
      </div>
      <h2>Incidents</h2>
      {incidents.length === 0 ? (
        <p className="muted">No incidents for this device.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Reported</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map((incident) => (
              <tr key={incident.id}>
                <td>
                  <Link href={`/incidents/${incident.id}`}>{incident.title}</Link>
                  <SampleBadge show={incident.is_sample} />
                </td>
                <td>
                  <StatusBadge value={incident.status} />
                </td>
                <td>{formatWhen(incident.reported_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
