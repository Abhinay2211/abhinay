import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { getSite, listDevicesForSite, listIncidentsForSite } from "@/lib/records";

export default async function SiteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const site = await getSite(id);
  if (!site) notFound();
  const [devices, incidents] = await Promise.all([listDevicesForSite(id), listIncidentsForSite(id)]);

  return (
    <>
      <div className="page-header">
        <h1>
          {site.name}
          <SampleBadge show={site.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/sites/${site.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/sites">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Customer</span>
          <Link href={`/customers/${site.customer_id}`}>{site.customer_name}</Link>
        </div>
        <div>
          <span className="muted">Address</span>
          <span>{site.address}</span>
        </div>
      </div>
      <h2>Devices</h2>
      {devices.length === 0 ? (
        <p className="muted">No devices installed at this site.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Serial</th>
              <th>Product</th>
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
                <td>
                  <StatusBadge value={device.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Incidents</h2>
      {incidents.length === 0 ? (
        <p className="muted">No incidents at this site.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Device</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map((incident) => (
              <tr key={incident.id}>
                <td>
                  <Link href={`/incidents/${incident.id}`}>{incident.title}</Link>
                  <SampleBadge show={incident.is_sample} />
                </td>
                <td>{incident.serial_number}</td>
                <td>
                  <StatusBadge value={incident.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
