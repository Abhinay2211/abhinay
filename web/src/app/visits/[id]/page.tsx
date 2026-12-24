import Link from "next/link";
import { notFound } from "next/navigation";
import { RelatedTasks } from "@/components/RelatedTasks";
import { SampleBadge } from "@/components/SampleBadge";
import { formatWhen } from "@/lib/form";
import { getSiteVisit, listTasksForRelated } from "@/lib/service";

export default async function VisitDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const visit = await getSiteVisit(id);
  if (!visit) notFound();
  const tasks = await listTasksForRelated("site_visit", id);
  return (
    <>
      <div className="page-header">
        <h1>
          {visit.purpose}
          <SampleBadge show={visit.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/visits/${visit.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/visits">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Site</span>
          <Link href={`/sites/${visit.site_id}`}>{visit.site_name}</Link>
        </div>
        <div>
          <span className="muted">Device</span>
          {visit.device_id ? <Link href={`/devices/${visit.device_id}`}>{visit.serial_number}</Link> : <span>—</span>}
        </div>
        <div>
          <span className="muted">Visited</span>
          <span>{formatWhen(visit.visited_at)}</span>
        </div>
        <div>
          <span className="muted">Outcome</span>
          <span>{visit.outcome}</span>
        </div>
      </div>
      <RelatedTasks tasks={tasks} />
    </>
  );
}
