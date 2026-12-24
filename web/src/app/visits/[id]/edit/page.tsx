import { notFound } from "next/navigation";
import { updateSiteVisitAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { VisitForm } from "@/components/VisitForm";
import { listDevices, listSites } from "@/lib/records";
import { getSiteVisit } from "@/lib/service";

export default async function EditVisitPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [visit, sites, devices] = await Promise.all([getSiteVisit(id), listSites(), listDevices()]);
  if (!visit) notFound();
  return (
    <>
      <PageHeader title="Edit site visit" />
      <ErrorBanner message={error} />
      <VisitForm
        action={updateSiteVisitAction.bind(null, visit.id)}
        sites={sites}
        devices={devices}
        visit={visit}
        submitLabel="Save changes"
      />
    </>
  );
}
