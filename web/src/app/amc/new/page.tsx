import { createAmcAction } from "@/app/actions";
import { AmcForm } from "@/components/AmcForm";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listCustomers, listDevices } from "@/lib/records";

export default async function NewAmcPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const [customers, devices] = await Promise.all([listCustomers(), listDevices()]);
  return (
    <>
      <PageHeader title="Add AMC" />
      <ErrorBanner message={error} />
      <AmcForm action={createAmcAction} customers={customers} devices={devices} submitLabel="Save AMC" />
    </>
  );
}
