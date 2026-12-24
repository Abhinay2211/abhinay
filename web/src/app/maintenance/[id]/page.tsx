import Link from "next/link";
import { notFound } from "next/navigation";
import { RelatedTasks } from "@/components/RelatedTasks";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate, formatMoney, formatWhen } from "@/lib/form";
import { listCostsForRelated } from "@/lib/commercial";
import { getMaintenance, listTasksForRelated } from "@/lib/service";

export default async function MaintenanceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = await getMaintenance(id);
  if (!job) notFound();
  const [tasks, costs] = await Promise.all([listTasksForRelated("maintenance", id), listCostsForRelated("maintenance", id)]);
  return (
    <>
      <div className="page-header">
        <h1>
          Maintenance
          <SampleBadge show={job.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/maintenance/${job.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/maintenance">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Device</span>
          <Link href={`/devices/${job.device_id}`}>{job.serial_number}</Link>
        </div>
        <div>
          <span className="muted">Site</span>
          <Link href={`/sites/${job.site_id}`}>{job.site_name}</Link>
        </div>
        <div>
          <span className="muted">Incident</span>
          {job.incident_id ? <Link href={`/incidents/${job.incident_id}`}>{job.incident_title}</Link> : <span>—</span>}
        </div>
        <div>
          <span className="muted">Status</span>
          <StatusBadge value={job.status} />
        </div>
        <div>
          <span className="muted">Scheduled</span>
          <span>{formatWhen(job.scheduled_for)}</span>
        </div>
        <div>
          <span className="muted">Summary</span>
          <span>{job.summary}</span>
        </div>
      </div>
      <RelatedTasks tasks={tasks} />
      <h2>Costs</h2>
      {costs.length === 0 ? (
        <p className="muted">No costs recorded for this maintenance job.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Incurred</th>
            </tr>
          </thead>
          <tbody>
            {costs.map((cost) => (
              <tr key={cost.id}>
                <td>
                  <Link href={`/costs/${cost.id}`}>{formatMoney(cost.amount)}</Link>
                  <SampleBadge show={cost.is_sample} />
                </td>
                <td>{formatDate(cost.incurred_on)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
