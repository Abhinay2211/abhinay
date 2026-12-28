import { notFound } from "next/navigation";
import { updateAlertAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { toDatetimeLocal } from "@/lib/form";
import { listDevices } from "@/lib/records";
import { getMonitoringAlert } from "@/lib/technical";

export default async function EditAlertPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [alert, devices] = await Promise.all([getMonitoringAlert(id), listDevices()]);
  if (!alert) notFound();
  return (
    <>
      <PageHeader title="Edit alert" />
      <ErrorBanner message={error} />
      <form className="form" action={updateAlertAction.bind(null, alert.id)}>
        <label>
          Device
          <select name="device_id" required defaultValue={alert.device_id}>
            {devices.map((device) => (
              <option key={device.id} value={device.id}>
                {device.serial_number}
              </option>
            ))}
          </select>
        </label>
        <label>
          Raised at
          <input name="raised_at" type="datetime-local" required defaultValue={toDatetimeLocal(alert.raised_at)} />
        </label>
        <label>
          Status
          <select name="status" required defaultValue={alert.status}>
            <option value="open">Open</option>
            <option value="acknowledged">Acknowledged</option>
            <option value="closed">Closed</option>
          </select>
        </label>
        <label>
          Message
          <textarea name="message" required defaultValue={alert.message} />
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
