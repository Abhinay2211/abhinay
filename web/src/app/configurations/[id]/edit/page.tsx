import { notFound } from "next/navigation";
import { updateConfigurationAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { toDatetimeLocal } from "@/lib/form";
import { listDevices } from "@/lib/records";
import { getConfiguration } from "@/lib/technical";

export default async function EditConfigurationPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [row, devices] = await Promise.all([getConfiguration(id), listDevices()]);
  if (!row) notFound();
  return (
    <>
      <PageHeader title="Edit configuration" />
      <ErrorBanner message={error} />
      <form className="form" action={updateConfigurationAction.bind(null, row.id)}>
        <label>
          Device
          <select name="device_id" required defaultValue={row.device_id}>
            {devices.map((device) => (
              <option key={device.id} value={device.id}>
                {device.serial_number}
              </option>
            ))}
          </select>
        </label>
        <label>
          Recorded at
          <input name="recorded_at" type="datetime-local" required defaultValue={toDatetimeLocal(row.recorded_at)} />
        </label>
        <label>
          Configuration JSON
          <textarea name="config_json" required defaultValue={row.config_json} />
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
