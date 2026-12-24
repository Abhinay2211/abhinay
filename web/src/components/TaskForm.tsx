import { toDatetimeLocal } from "@/lib/form";
import type { Task, TaskRelatedKind } from "@/lib/types";

export function TaskForm({
  action,
  options,
  task,
  submitLabel,
}: {
  action: (formData: FormData) => void | Promise<void>;
  options: { kind: TaskRelatedKind; id: string; label: string }[];
  task?: Task;
  submitLabel: string;
}) {
  const defaultRelated = task ? `${task.related_kind}:${task.related_id}` : "";
  return (
    <form className="form" action={action}>
      <label>
        Title
        <input name="title" required defaultValue={task?.title ?? ""} />
      </label>
      <label>
        Related record
        <select name="related" required defaultValue={defaultRelated}>
          <option value="" disabled>
            Select record
          </option>
          {options.map((option) => (
            <option key={`${option.kind}:${option.id}`} value={`${option.kind}:${option.id}`}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Status
        <select name="status" required defaultValue={task?.status ?? "open"}>
          <option value="open">Open</option>
          <option value="done">Done</option>
        </select>
      </label>
      <label>
        Due at
        <input name="due_at" type="datetime-local" required defaultValue={task ? toDatetimeLocal(task.due_at) : ""} />
      </label>
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
