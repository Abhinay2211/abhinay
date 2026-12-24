import { createComponentAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listSpareParts } from "@/lib/commercial";
import { listDevices } from "@/lib/records";

export default async function NewComponentPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const [devices, parts] = await Promise.all([listDevices(), listSpareParts()]);
  return (
    <>
      <PageHeader title="Add component" />
      <ErrorBanner message={error} />
      <form className="form" action={createComponentAction}>
        <label>
          Device
          <select name="device_id" required defaultValue="">
            <option value="" disabled>
              Select device
            </option>
            {devices.map((device) => (
              <option key={device.id} value={device.id}>
                {device.serial_number}
              </option>
            ))}
          </select>
        </label>
        <label>
          Spare part
          <select name="spare_part_id" required defaultValue="">
            <option value="" disabled>
              Select spare part
            </option>
            {parts.map((part) => (
              <option key={part.id} value={part.id}>
                {part.name} ({part.part_code})
              </option>
            ))}
          </select>
        </label>
        <label>
          Quantity
          <input name="quantity" type="number" min="1" step="1" required />
        </label>
        <button type="submit">Save component</button>
      </form>
    </>
  );
}
