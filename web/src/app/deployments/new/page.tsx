import { createDeploymentAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listDevices } from "@/lib/records";
import { listFirmwareReleases } from "@/lib/technical";

export default async function NewDeploymentPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const [devices, releases] = await Promise.all([listDevices(), listFirmwareReleases()]);
  return (
    <>
      <PageHeader title="Add deployment" />
      <ErrorBanner message={error} />
      <form className="form" action={createDeploymentAction}>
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
          Firmware release
          <select name="firmware_release_id" required defaultValue="">
            <option value="" disabled>
              Select release
            </option>
            {releases.map((release) => (
              <option key={release.id} value={release.id}>
                {release.product_name} {release.version}
              </option>
            ))}
          </select>
        </label>
        <label>
          Deployed at
          <input name="deployed_at" type="datetime-local" required />
        </label>
        <label>
          Status
          <select name="status" required defaultValue="pending">
            <option value="pending">Pending</option>
            <option value="deployed">Deployed</option>
            <option value="failed">Failed</option>
          </select>
        </label>
        <button type="submit">Save deployment</button>
      </form>
    </>
  );
}
