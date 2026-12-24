import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { listMaintenance } from "@/lib/service";

export default async function MaintenancePage() {
  const jobs = await listMaintenance();
  return (
    <>
      <PageHeader title="Maintenance" actionHref="/maintenance/new" actionLabel="Add maintenance" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {jobs.length === 0 ? (
        <p className="muted">No maintenance jobs yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Summary</th>
              <th>Device</th>
              <th>Site</th>
              <th>Status</th>
              <th>Scheduled</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/maintenance/${job.id}`}>{job.summary}</Link>
                  <SampleBadge show={job.is_sample} />
                </td>
                <td>{job.serial_number}</td>
                <td>{job.site_name}</td>
                <td>
                  <StatusBadge value={job.status} />
                </td>
                <td>{formatWhen(job.scheduled_for)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
