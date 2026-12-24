import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { getTask, relatedHref } from "@/lib/service";

export default async function TaskDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const task = await getTask(id);
  if (!task) notFound();
  return (
    <>
      <div className="page-header">
        <h1>
          {task.title}
          <SampleBadge show={task.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/tasks/${task.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/tasks">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Status</span>
          <StatusBadge value={task.status} />
        </div>
        <div>
          <span className="muted">Due</span>
          <span>{formatWhen(task.due_at)}</span>
        </div>
        <div>
          <span className="muted">Related</span>
          <Link href={relatedHref(task.related_kind, task.related_id)}>{task.related_kind.replaceAll("_", " ")}</Link>
        </div>
      </div>
    </>
  );
}
