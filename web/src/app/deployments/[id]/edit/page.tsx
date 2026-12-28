import { notFound } from "next/navigation";
import { updateDeploymentAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { toDatetimeLocal } from "@/lib/form";
import { listDevices } from "@/lib/records";
import { getFirmwareDeployment, listFirmwareReleases } from "@/lib/technical";

export default async function EditDeploymentPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [deployment, devices, releases] = await Promise.all([
    getFirmwareDeployment(id),
    listDevices(),
    listFirmwareReleases(),
  ]);
  if (!deployment) notFound();
  return (
    <>
      <PageHeader title="Edit deployment" />
      <ErrorBanner message={error} />
      <form className="form" action={updateDeploymentAction.bind(null, deployment.id)}>
        <label>
          Device
          <select name="device_id" required defaultValue={deployment.device_id}>
            {devices.map((device) => (
              <option key={device.id} value={device.id}>
                {device.serial_number}
              </option>
            ))}
          </select>
        </label>
        <label>
          Firmware release
          <select name="firmware_release_id" required defaultValue={deployment.firmware_release_id}>
            {releases.map((release) => (
              <option key={release.id} value={release.id}>
                {release.product_name} {release.version}
              </option>
            ))}
          </select>
        </label>
        <label>
          Deployed at
          <input name="deployed_at" type="datetime-local" required defaultValue={toDatetimeLocal(deployment.deployed_at)} />
        </label>
        <label>
          Status
          <select name="status" required defaultValue={deployment.status}>
            <option value="pending">Pending</option>
            <option value="deployed">Deployed</option>
            <option value="failed">Failed</option>
          </select>
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
