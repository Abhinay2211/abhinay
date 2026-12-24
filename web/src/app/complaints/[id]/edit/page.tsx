import { notFound } from "next/navigation";
import { updateComplaintAction } from "@/app/actions";
import { ComplaintForm } from "@/components/ComplaintForm";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listCustomers, listDevices, listIncidents, listSites } from "@/lib/records";
import { getComplaint } from "@/lib/service";

export default async function EditComplaintPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [complaint, customers, sites, devices, incidents] = await Promise.all([
    getComplaint(id),
    listCustomers(),
    listSites(),
    listDevices(),
    listIncidents(),
  ]);
  if (!complaint) notFound();
  return (
    <>
      <PageHeader title="Edit complaint" />
      <ErrorBanner message={error} />
      <ComplaintForm
        action={updateComplaintAction.bind(null, complaint.id)}
        customers={customers}
        sites={sites}
        devices={devices}
        incidents={incidents}
        complaint={complaint}
        submitLabel="Save changes"
      />
    </>
  );
}
