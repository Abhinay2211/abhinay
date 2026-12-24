import { notFound } from "next/navigation";
import { updateWarrantyAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { toDateInput } from "@/lib/form";
import { listDevices } from "@/lib/records";
import { getWarranty } from "@/lib/service";

export default async function EditWarrantyPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [warranty, devices] = await Promise.all([getWarranty(id), listDevices()]);
  if (!warranty) notFound();
  return (
    <>
      <PageHeader title="Edit warranty" />
      <ErrorBanner message={error} />
      <form className="form" action={updateWarrantyAction.bind(null, warranty.id)}>
        <label>
          Device
          <select name="device_id" required defaultValue={warranty.device_id}>
            {devices.map((device) => (
              <option key={device.id} value={device.id}>
                {device.serial_number}
              </option>
            ))}
          </select>
        </label>
        <label>
          Starts on
          <input name="starts_on" type="date" required defaultValue={toDateInput(warranty.starts_on)} />
        </label>
        <label>
          Ends on
          <input name="ends_on" type="date" required defaultValue={toDateInput(warranty.ends_on)} />
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
