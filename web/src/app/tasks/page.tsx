import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { listTasks, relatedHref } from "@/lib/service";

export default async function TasksPage() {
  const tasks = await listTasks();
  return (
    <>
      <PageHeader title="Tasks" actionHref="/tasks/new" actionLabel="Add task" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {tasks.length === 0 ? (
        <p className="muted">No tasks yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Related</th>
              <th>Status</th>
              <th>Due</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>
                  <Link href={`/tasks/${task.id}`}>{task.title}</Link>
                  <SampleBadge show={task.is_sample} />
                </td>
                <td>
                  <Link href={relatedHref(task.related_kind, task.related_id)}>{task.related_kind.replaceAll("_", " ")}</Link>
                </td>
                <td>
                  <StatusBadge value={task.status} />
                </td>
                <td>{formatWhen(task.due_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
