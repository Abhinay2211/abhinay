import { createSiteVisitAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { VisitForm } from "@/components/VisitForm";
import { listDevices, listSites } from "@/lib/records";

export default async function NewVisitPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const [sites, devices] = await Promise.all([listSites(), listDevices()]);
  return (
    <>
      <PageHeader title="Add site visit" />
      <ErrorBanner message={error} />
      <VisitForm action={createSiteVisitAction} sites={sites} devices={devices} submitLabel="Save visit" />
    </>
  );
}
