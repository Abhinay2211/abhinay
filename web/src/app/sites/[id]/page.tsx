import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { getSite, listDevicesForSite, listIncidentsForSite } from "@/lib/records";
import { listComplaintsForSite, listMaintenanceForSite, listSiteVisitsForSite } from "@/lib/service";

export default async function SiteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const site = await getSite(id);
  if (!site) notFound();
  const [devices, incidents, visits, maintenance, complaints] = await Promise.all([
    listDevicesForSite(id),
    listIncidentsForSite(id),
    listSiteVisitsForSite(id),
    listMaintenanceForSite(id),
    listComplaintsForSite(id),
  ]);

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
      <h2>Site visits</h2>
      {visits.length === 0 ? (
        <p className="muted">No visits at this site.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Purpose</th>
              <th>Visited</th>
            </tr>
          </thead>
          <tbody>
            {visits.map((visit) => (
              <tr key={visit.id}>
                <td>
                  <Link href={`/visits/${visit.id}`}>{visit.purpose}</Link>
                  <SampleBadge show={visit.is_sample} />
                </td>
                <td>{formatWhen(visit.visited_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Maintenance</h2>
      {maintenance.length === 0 ? (
        <p className="muted">No maintenance at this site.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Summary</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {maintenance.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/maintenance/${job.id}`}>{job.summary}</Link>
                  <SampleBadge show={job.is_sample} />
                </td>
                <td>
                  <StatusBadge value={job.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Complaints</h2>
      {complaints.length === 0 ? (
        <p className="muted">No complaints at this site.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => (
              <tr key={complaint.id}>
                <td>
                  <Link href={`/complaints/${complaint.id}`}>{complaint.title}</Link>
                  <SampleBadge show={complaint.is_sample} />
                </td>
                <td>
                  <StatusBadge value={complaint.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
