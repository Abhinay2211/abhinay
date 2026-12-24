import Link from "next/link";
import { notFound } from "next/navigation";
import { RelatedTasks } from "@/components/RelatedTasks";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { getComplaint, listTasksForRelated } from "@/lib/service";

export default async function ComplaintDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const complaint = await getComplaint(id);
  if (!complaint) notFound();
  const tasks = await listTasksForRelated("complaint", id);
  return (
    <>
      <div className="page-header">
        <h1>
          {complaint.title}
          <SampleBadge show={complaint.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/complaints/${complaint.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/complaints">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Customer</span>
          <Link href={`/customers/${complaint.customer_id}`}>{complaint.customer_name}</Link>
        </div>
        <div>
          <span className="muted">Site</span>
          {complaint.site_id ? <Link href={`/sites/${complaint.site_id}`}>{complaint.site_name}</Link> : <span>—</span>}
        </div>
        <div>
          <span className="muted">Device</span>
          {complaint.device_id ? (
            <Link href={`/devices/${complaint.device_id}`}>{complaint.serial_number}</Link>
          ) : (
            <span>—</span>
          )}
        </div>
        <div>
          <span className="muted">Incident</span>
          {complaint.incident_id ? (
            <Link href={`/incidents/${complaint.incident_id}`}>{complaint.incident_title}</Link>
          ) : (
            <span>—</span>
          )}
        </div>
        <div>
          <span className="muted">Status</span>
          <StatusBadge value={complaint.status} />
        </div>
        <div>
          <span className="muted">Opened</span>
          <span>{formatWhen(complaint.opened_at)}</span>
        </div>
        <div>
          <span className="muted">Description</span>
          <span>{complaint.description}</span>
        </div>
      </div>
      <RelatedTasks tasks={tasks} />
    </>
  );
}
