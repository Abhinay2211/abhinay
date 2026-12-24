import { notFound } from "next/navigation";
import { updateTaskAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { TaskForm } from "@/components/TaskForm";
import { getTask, listRelatedOptions } from "@/lib/service";

export default async function EditTaskPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [task, options] = await Promise.all([getTask(id), listRelatedOptions()]);
  if (!task) notFound();
  return (
    <>
      <PageHeader title="Edit task" />
      <ErrorBanner message={error} />
      <TaskForm
        action={updateTaskAction.bind(null, task.id)}
        options={options}
        task={task}
        submitLabel="Save changes"
      />
    </>
  );
}
