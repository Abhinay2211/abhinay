import { createWarrantyAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listDevices } from "@/lib/records";

export default async function NewWarrantyPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const devices = await listDevices();
  return (
    <>
      <PageHeader title="Add warranty" />
      <ErrorBanner message={error} />
      <form className="form" action={createWarrantyAction}>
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
          Starts on
          <input name="starts_on" type="date" required />
        </label>
        <label>
          Ends on
          <input name="ends_on" type="date" required />
        </label>
        <button type="submit">Save warranty</button>
      </form>
    </>
  );
}
