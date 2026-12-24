import { createAlertAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listDevices } from "@/lib/records";

export default async function NewAlertPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const devices = await listDevices();
  return (
    <>
      <PageHeader title="Add alert" />
      <ErrorBanner message={error} />
      <form className="form" action={createAlertAction}>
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
          Raised at
          <input name="raised_at" type="datetime-local" required />
        </label>
        <label>
          Status
          <select name="status" required defaultValue="open">
            <option value="open">Open</option>
            <option value="acknowledged">Acknowledged</option>
            <option value="closed">Closed</option>
          </select>
        </label>
        <label>
          Message
          <textarea name="message" required />
        </label>
        <button type="submit">Save alert</button>
      </form>
    </>
  );
}
