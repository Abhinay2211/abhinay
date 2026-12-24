import Link from "next/link";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import type { Task } from "@/lib/types";

export function RelatedTasks({ tasks }: { tasks: Task[] }) {
  return (
    <>
      <h2>Tasks</h2>
      {tasks.length === 0 ? (
        <p className="muted">No tasks for this record.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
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
