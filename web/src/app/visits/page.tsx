import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { formatWhen } from "@/lib/form";
import { listSiteVisits } from "@/lib/service";

export default async function VisitsPage() {
  const visits = await listSiteVisits();
  return (
    <>
      <PageHeader title="Site visits" actionHref="/visits/new" actionLabel="Add visit" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {visits.length === 0 ? (
        <p className="muted">No site visits yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Purpose</th>
              <th>Site</th>
              <th>Device</th>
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
                <td>{visit.site_name}</td>
                <td>{visit.serial_number ?? "—"}</td>
                <td>{formatWhen(visit.visited_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
