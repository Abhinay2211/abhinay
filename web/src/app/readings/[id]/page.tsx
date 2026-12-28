import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { formatWhen } from "@/lib/form";
import { getDeviceReading } from "@/lib/technical";

export default async function ReadingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const reading = await getDeviceReading(id);
  if (!reading) notFound();
  return (
    <>
      <div className="page-header">
        <h1>
          {reading.serial_number} · {reading.metric}
          <SampleBadge show={reading.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/readings/${reading.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/monitoring">
          Back to monitoring
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Device</span>
          <Link href={`/devices/${reading.device_id}`}>{reading.serial_number}</Link>
        </div>
        <div>
          <span className="muted">Metric</span>
          <span>{reading.metric}</span>
        </div>
        <div>
          <span className="muted">Value</span>
          <span>{reading.value}</span>
        </div>
        <div>
          <span className="muted">Recorded</span>
          <span>{formatWhen(reading.recorded_at)}</span>
        </div>
      </div>
    </>
  );
}
