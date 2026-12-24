import { createReadingAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listDevices } from "@/lib/records";

export default async function NewReadingPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const devices = await listDevices();
  return (
    <>
      <PageHeader title="Record reading" />
      <ErrorBanner message={error} />
      <form className="form" action={createReadingAction}>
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
          Recorded at
          <input name="recorded_at" type="datetime-local" required />
        </label>
        <label>
          Metric
          <input name="metric" required />
        </label>
        <label>
          Value
          <input name="value" required />
        </label>
        <button type="submit">Save reading</button>
      </form>
    </>
  );
}
