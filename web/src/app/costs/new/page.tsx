import { createCostAction } from "@/app/actions";
import { CostForm } from "@/components/CostForm";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listCostRelatedOptions } from "@/lib/commercial";

export default async function NewCostPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const options = await listCostRelatedOptions();
  return (
    <>
      <PageHeader title="Add cost" />
      <ErrorBanner message={error} />
      <CostForm action={createCostAction} options={options} submitLabel="Save cost" />
    </>
  );
}
