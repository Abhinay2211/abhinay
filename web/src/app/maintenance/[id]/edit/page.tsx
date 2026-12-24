import { notFound } from "next/navigation";
import { updateMaintenanceAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { MaintenanceForm } from "@/components/MaintenanceForm";
import { PageHeader } from "@/components/PageHeader";
import { listDevices, listIncidents, listSites } from "@/lib/records";
import { getMaintenance } from "@/lib/service";

export default async function EditMaintenancePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [job, devices, sites, incidents] = await Promise.all([
    getMaintenance(id),
    listDevices(),
    listSites(),
    listIncidents(),
  ]);
  if (!job) notFound();
  return (
    <>
      <PageHeader title="Edit maintenance" />
      <ErrorBanner message={error} />
      <MaintenanceForm
        action={updateMaintenanceAction.bind(null, job.id)}
        devices={devices}
        sites={sites}
        incidents={incidents}
        job={job}
        submitLabel="Save changes"
      />
    </>
  );
}
