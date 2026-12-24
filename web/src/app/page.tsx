import Link from "next/link";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { dashboardCounts, listIncidents } from "@/lib/records";

export default async function HomePage() {
  const [counts, incidents] = await Promise.all([dashboardCounts(), listIncidents()]);
  const recent = incidents.slice(0, 5);

  return (
    <>
      <div className="page-header">
        <h1>Overview</h1>
      </div>
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records so the screens are not empty. New records you add are live
        data.
      </p>
      <div className="stats">
        <Link className="stat" href="/customers">
          <strong>{counts.customers}</strong>
          Customers
        </Link>
        <Link className="stat" href="/sites">
          <strong>{counts.sites}</strong>
          Sites
        </Link>
        <Link className="stat" href="/products">
          <strong>{counts.products}</strong>
          Products
        </Link>
        <Link className="stat" href="/devices">
          <strong>{counts.devices}</strong>
          Devices
        </Link>
        <Link className="stat" href="/incidents">
          <strong>{counts.incidents_open}</strong>
          Open incidents
        </Link>
      </div>
      <h2>Recent incidents</h2>
      {recent.length === 0 ? (
        <p className="muted">No incidents yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Device</th>
              <th>Status</th>
              <th>Reported</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((incident) => (
              <tr key={incident.id}>
                <td>
                  <Link href={`/incidents/${incident.id}`}>{incident.title}</Link>
                  <SampleBadge show={incident.is_sample} />
                </td>
                <td>{incident.serial_number}</td>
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
