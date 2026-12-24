import { createMaintenanceAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { MaintenanceForm } from "@/components/MaintenanceForm";
import { PageHeader } from "@/components/PageHeader";
import { listDevices, listIncidents, listSites } from "@/lib/records";

export default async function NewMaintenancePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const [devices, sites, incidents] = await Promise.all([listDevices(), listSites(), listIncidents()]);
  return (
    <>
      <PageHeader title="Add maintenance" />
      <ErrorBanner message={error} />
      <MaintenanceForm
        action={createMaintenanceAction}
        devices={devices}
        sites={sites}
        incidents={incidents}
        submitLabel="Save maintenance"
      />
    </>
  );
}
