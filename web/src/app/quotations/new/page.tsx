import { createQuotationAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { QuotationForm } from "@/components/QuotationForm";
import { listCustomers, listProducts } from "@/lib/records";

export default async function NewQuotationPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const [customers, products] = await Promise.all([listCustomers(), listProducts()]);
  return (
    <>
      <PageHeader title="Add quotation" />
      <ErrorBanner message={error} />
      <QuotationForm action={createQuotationAction} customers={customers} products={products} submitLabel="Save quotation" />
    </>
  );
}
