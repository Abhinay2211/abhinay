import { notFound } from "next/navigation";
import { updateComponentAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { getDeviceComponent, listSpareParts } from "@/lib/commercial";
import { listDevices } from "@/lib/records";

export default async function EditComponentPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [component, devices, parts] = await Promise.all([getDeviceComponent(id), listDevices(), listSpareParts()]);
  if (!component) notFound();
  return (
    <>
      <PageHeader title="Edit component" />
      <ErrorBanner message={error} />
      <form className="form" action={updateComponentAction.bind(null, component.id)}>
        <label>
          Device
          <select name="device_id" required defaultValue={component.device_id}>
            {devices.map((device) => (
              <option key={device.id} value={device.id}>
                {device.serial_number}
              </option>
            ))}
          </select>
        </label>
        <label>
          Spare part
          <select name="spare_part_id" required defaultValue={component.spare_part_id}>
            {parts.map((part) => (
              <option key={part.id} value={part.id}>
                {part.name} ({part.part_code})
              </option>
            ))}
          </select>
        </label>
        <label>
          Quantity
          <input name="quantity" type="number" min="1" step="1" required defaultValue={component.quantity} />
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
