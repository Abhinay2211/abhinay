import { notFound } from "next/navigation";
import { updateQuotationAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { QuotationForm } from "@/components/QuotationForm";
import { getQuotation, listQuotationLines } from "@/lib/commercial";
import { listCustomers, listProducts } from "@/lib/records";

export default async function EditQuotationPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [quotation, lines, customers, products] = await Promise.all([
    getQuotation(id),
    listQuotationLines(id),
    listCustomers(),
    listProducts(),
  ]);
  if (!quotation) notFound();
  return (
    <>
      <PageHeader title="Edit quotation" />
      <ErrorBanner message={error} />
      <QuotationForm
        action={updateQuotationAction.bind(null, quotation.id)}
        customers={customers}
        products={products}
        quotation={quotation}
        lines={lines}
        submitLabel="Save changes"
      />
    </>
  );
}
