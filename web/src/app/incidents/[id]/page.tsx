import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { getIncident } from "@/lib/records";

export default async function IncidentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const incident = await getIncident(id);
  if (!incident) notFound();

  return (
    <>
      <div className="page-header">
        <h1>
          {incident.title}
          <SampleBadge show={incident.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/incidents/${incident.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/incidents">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Device</span>
          <Link href={`/devices/${incident.device_id}`}>{incident.serial_number}</Link>
        </div>
        <div>
          <span className="muted">Site</span>
          <Link href={`/sites/${incident.site_id}`}>{incident.site_name}</Link>
        </div>
        <div>
          <span className="muted">Customer</span>
          <Link href={`/customers/${incident.customer_id}`}>{incident.customer_name}</Link>
        </div>
        <div>
          <span className="muted">Status</span>
          <StatusBadge value={incident.status} />
        </div>
        <div>
          <span className="muted">Severity</span>
          <StatusBadge value={incident.severity} />
        </div>
        <div>
          <span className="muted">Reported</span>
          <span>{formatWhen(incident.reported_at)}</span>
        </div>
        <div>
          <span className="muted">Description</span>
          <span>{incident.description}</span>
        </div>
      </div>
    </>
  );
}
