import { notFound } from "next/navigation";
import { updateAmcAction } from "@/app/actions";
import { AmcForm } from "@/components/AmcForm";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listCustomers, listDevices } from "@/lib/records";
import { getAmcContract } from "@/lib/service";

export default async function EditAmcPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [contract, customers, devices] = await Promise.all([getAmcContract(id), listCustomers(), listDevices()]);
  if (!contract) notFound();
  return (
    <>
      <PageHeader title="Edit AMC" />
      <ErrorBanner message={error} />
      <AmcForm
        action={updateAmcAction.bind(null, contract.id)}
        customers={customers}
        devices={devices}
        contract={contract}
        selectedDeviceIds={contract.device_ids}
        submitLabel="Save changes"
      />
    </>
  );
}
