import { notFound } from "next/navigation";
import { updateCostAction } from "@/app/actions";
import { CostForm } from "@/components/CostForm";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { getCostEntry, listCostRelatedOptions } from "@/lib/commercial";

export default async function EditCostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [cost, options] = await Promise.all([getCostEntry(id), listCostRelatedOptions()]);
  if (!cost) notFound();
  return (
    <>
      <PageHeader title="Edit cost" />
      <ErrorBanner message={error} />
      <CostForm
        action={updateCostAction.bind(null, cost.id)}
        options={options}
        cost={cost}
        submitLabel="Save changes"
      />
    </>
  );
}
