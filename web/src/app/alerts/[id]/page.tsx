import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { getMonitoringAlert } from "@/lib/technical";

export default async function AlertDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const alert = await getMonitoringAlert(id);
  if (!alert) notFound();
  return (
    <>
      <div className="page-header">
        <h1>
          Alert {alert.serial_number}
          <SampleBadge show={alert.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/alerts/${alert.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/monitoring">
          Back to monitoring
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Device</span>
          <Link href={`/devices/${alert.device_id}`}>{alert.serial_number}</Link>
        </div>
        <div>
          <span className="muted">Status</span>
          <StatusBadge value={alert.status} />
        </div>
        <div>
          <span className="muted">Raised</span>
          <span>{formatWhen(alert.raised_at)}</span>
        </div>
        <div>
          <span className="muted">Message</span>
          <span>{alert.message}</span>
        </div>
      </div>
    </>
  );
}
