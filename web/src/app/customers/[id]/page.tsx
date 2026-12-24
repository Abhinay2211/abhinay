import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { getCustomer, listDevicesForCustomer, listSitesForCustomer } from "@/lib/records";

export default async function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const customer = await getCustomer(id);
  if (!customer) notFound();
  const [sites, devices] = await Promise.all([listSitesForCustomer(id), listDevicesForCustomer(id)]);

  return (
    <>
      <div className="page-header">
        <h1>
          {customer.name}
          <SampleBadge show={customer.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/customers/${customer.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/customers">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Contact</span>
          <span>{customer.contact_name ?? "—"}</span>
        </div>
        <div>
          <span className="muted">Email</span>
          <span>{customer.contact_email ?? "—"}</span>
        </div>
        <div>
          <span className="muted">Phone</span>
          <span>{customer.contact_phone ?? "—"}</span>
        </div>
      </div>
      <h2>Sites</h2>
      {sites.length === 0 ? (
        <p className="muted">No sites for this customer.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {sites.map((site) => (
              <tr key={site.id}>
                <td>
                  <Link href={`/sites/${site.id}`}>{site.name}</Link>
                  <SampleBadge show={site.is_sample} />
                </td>
                <td>{site.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Devices</h2>
      {devices.length === 0 ? (
        <p className="muted">No devices installed for this customer.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Serial</th>
              <th>Product</th>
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
