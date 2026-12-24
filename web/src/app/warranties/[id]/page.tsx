import Link from "next/link";
import { notFound } from "next/navigation";
import { RelatedTasks } from "@/components/RelatedTasks";
import { SampleBadge } from "@/components/SampleBadge";
import { formatDate } from "@/lib/form";
import { getWarranty, listTasksForRelated } from "@/lib/service";

export default async function WarrantyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const warranty = await getWarranty(id);
  if (!warranty) notFound();
  const tasks = await listTasksForRelated("warranty", id);
  return (
    <>
      <div className="page-header">
        <h1>
          Warranty {warranty.serial_number}
          <SampleBadge show={warranty.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/warranties/${warranty.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/warranties">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Device</span>
          <Link href={`/devices/${warranty.device_id}`}>{warranty.serial_number}</Link>
        </div>
        <div>
          <span className="muted">Starts</span>
          <span>{formatDate(warranty.starts_on)}</span>
        </div>
        <div>
          <span className="muted">Ends</span>
          <span>{formatDate(warranty.ends_on)}</span>
        </div>
      </div>
      <RelatedTasks tasks={tasks} />
    </>
  );
}
