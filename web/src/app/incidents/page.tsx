import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { listIncidents } from "@/lib/records";

export default async function IncidentsPage() {
  const incidents = await listIncidents();
  return (
    <>
      <PageHeader title="Incidents" actionHref="/incidents/new" actionLabel="Add incident" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {incidents.length === 0 ? (
        <p className="muted">No incidents yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Device</th>
              <th>Site</th>
              <th>Severity</th>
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
                <td>{incident.serial_number}</td>
                <td>{incident.site_name}</td>
                <td>
                  <StatusBadge value={incident.severity} />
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
