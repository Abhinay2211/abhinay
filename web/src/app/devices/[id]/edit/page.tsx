import { notFound } from "next/navigation";
import { updateDeviceAction } from "@/app/actions";
import { DeviceForm } from "@/components/DeviceForm";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { getDevice, listCustomers, listProducts, listSites } from "@/lib/records";

export default async function EditDevicePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [device, products, customers, sites] = await Promise.all([
    getDevice(id),
    listProducts(),
    listCustomers(),
    listSites(),
  ]);
  if (!device) notFound();
  const action = updateDeviceAction.bind(null, device.id);

  return (
    <>
      <PageHeader title={`Edit ${device.serial_number}`} />
      <ErrorBanner message={error} />
      <DeviceForm
        action={action}
        products={products}
        customers={customers}
        sites={sites}
        device={device}
        submitLabel="Save changes"
      />
    </>
  );
}
