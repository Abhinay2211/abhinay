import { notFound } from "next/navigation";
import { updateReadingAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { toDatetimeLocal } from "@/lib/form";
import { listDevices } from "@/lib/records";
import { getDeviceReading } from "@/lib/technical";

export default async function EditReadingPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [reading, devices] = await Promise.all([getDeviceReading(id), listDevices()]);
  if (!reading) notFound();
  return (
    <>
      <PageHeader title="Edit reading" />
      <ErrorBanner message={error} />
      <form className="form" action={updateReadingAction.bind(null, reading.id)}>
        <label>
          Device
          <select name="device_id" required defaultValue={reading.device_id}>
            {devices.map((device) => (
              <option key={device.id} value={device.id}>
                {device.serial_number}
              </option>
            ))}
          </select>
        </label>
        <label>
          Recorded at
          <input name="recorded_at" type="datetime-local" required defaultValue={toDatetimeLocal(reading.recorded_at)} />
        </label>
        <label>
          Metric
          <input name="metric" required defaultValue={reading.metric} />
        </label>
        <label>
          Value
          <input name="value" required defaultValue={reading.value} />
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
