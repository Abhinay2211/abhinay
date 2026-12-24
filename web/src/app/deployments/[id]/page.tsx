import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { getFirmwareDeployment } from "@/lib/technical";

export default async function DeploymentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deployment = await getFirmwareDeployment(id);
  if (!deployment) notFound();
  return (
    <>
      <div className="page-header">
        <h1>
          {deployment.serial_number} · {deployment.version}
          <SampleBadge show={deployment.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/deployments/${deployment.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/deployments">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Device</span>
          <Link href={`/devices/${deployment.device_id}`}>{deployment.serial_number}</Link>
        </div>
        <div>
          <span className="muted">Firmware</span>
          <Link href={`/firmware/${deployment.firmware_release_id}`}>
            {deployment.product_name} {deployment.version}
          </Link>
        </div>
        <div>
          <span className="muted">Status</span>
          <StatusBadge value={deployment.status} />
        </div>
        <div>
          <span className="muted">Deployed</span>
          <span>{formatWhen(deployment.deployed_at)}</span>
        </div>
      </div>
    </>
  );
}
