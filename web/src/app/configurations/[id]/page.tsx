import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { formatWhen } from "@/lib/form";
import { getConfiguration } from "@/lib/technical";

export default async function ConfigurationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = await getConfiguration(id);
  if (!row) notFound();
  return (
    <>
      <div className="page-header">
        <h1>
          Configuration {row.serial_number}
          <SampleBadge show={row.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/configurations/${row.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/configurations">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Device</span>
          <Link href={`/devices/${row.device_id}`}>{row.serial_number}</Link>
        </div>
        <div>
          <span className="muted">Recorded</span>
          <span>{formatWhen(row.recorded_at)}</span>
        </div>
        <div>
          <span className="muted">Configuration</span>
          <pre>{row.config_json}</pre>
        </div>
      </div>
    </>
  );
}
