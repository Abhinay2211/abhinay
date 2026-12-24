import { notFound } from "next/navigation";
import { updateIncidentAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { IncidentForm } from "@/components/IncidentForm";
import { PageHeader } from "@/components/PageHeader";
import { getIncident, listDevices, listSites } from "@/lib/records";

export default async function EditIncidentPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [incident, devices, sites] = await Promise.all([getIncident(id), listDevices(), listSites()]);
  if (!incident) notFound();
  const action = updateIncidentAction.bind(null, incident.id);

  return (
    <>
      <PageHeader title={`Edit ${incident.title}`} />
      <ErrorBanner message={error} />
      <IncidentForm
        action={action}
        devices={devices}
        sites={sites}
        incident={incident}
        submitLabel="Save changes"
      />
    </>
  );
}
