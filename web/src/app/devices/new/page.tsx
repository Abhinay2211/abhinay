import { createDeviceAction } from "@/app/actions";
import { DeviceForm } from "@/components/DeviceForm";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listCustomers, listProducts, listSites } from "@/lib/records";

export default async function NewDevicePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const [products, customers, sites] = await Promise.all([listProducts(), listCustomers(), listSites()]);
  return (
    <>
      <PageHeader title="Add device" />
      <ErrorBanner message={error} />
      {products.length === 0 ? (
        <p className="muted">Add a product before creating a device.</p>
      ) : (
        <DeviceForm
          action={createDeviceAction}
          products={products}
          customers={customers}
          sites={sites}
          submitLabel="Save device"
        />
      )}
    </>
  );
}
