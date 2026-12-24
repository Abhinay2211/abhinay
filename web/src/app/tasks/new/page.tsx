import { createTaskAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { TaskForm } from "@/components/TaskForm";
import { listRelatedOptions } from "@/lib/service";

export default async function NewTaskPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const options = await listRelatedOptions();
  return (
    <>
      <PageHeader title="Add task" />
      <ErrorBanner message={error} />
      {options.length === 0 ? (
        <p className="muted">Add a service record before creating a task.</p>
      ) : (
        <TaskForm action={createTaskAction} options={options} submitLabel="Save task" />
      )}
    </>
  );
}
