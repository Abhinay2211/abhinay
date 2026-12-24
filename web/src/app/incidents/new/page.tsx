import { createIncidentAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { IncidentForm } from "@/components/IncidentForm";
import { PageHeader } from "@/components/PageHeader";
import { listDevices, listSites } from "@/lib/records";

export default async function NewIncidentPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const [devices, sites] = await Promise.all([listDevices(), listSites()]);
  return (
    <>
      <PageHeader title="Add incident" />
      <ErrorBanner message={error} />
      {devices.length === 0 || sites.length === 0 ? (
        <p className="muted">Add a device and a site before creating an incident.</p>
      ) : (
        <IncidentForm action={createIncidentAction} devices={devices} sites={sites} submitLabel="Save incident" />
      )}
    </>
  );
}
