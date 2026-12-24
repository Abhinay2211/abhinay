import { createComplaintAction } from "@/app/actions";
import { ComplaintForm } from "@/components/ComplaintForm";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listCustomers, listDevices, listIncidents, listSites } from "@/lib/records";

export default async function NewComplaintPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const [customers, sites, devices, incidents] = await Promise.all([
    listCustomers(),
    listSites(),
    listDevices(),
    listIncidents(),
  ]);
  return (
    <>
      <PageHeader title="Add complaint" />
      <ErrorBanner message={error} />
      <ComplaintForm
        action={createComplaintAction}
        customers={customers}
        sites={sites}
        devices={devices}
        incidents={incidents}
        submitLabel="Save complaint"
      />
    </>
  );
}
