import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { listFirmwareDeployments } from "@/lib/technical";

export default async function DeploymentsPage() {
  const deployments = await listFirmwareDeployments();
  return (
    <>
      <PageHeader title="Deployments" actionHref="/deployments/new" actionLabel="Add deployment" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {deployments.length === 0 ? (
        <p className="muted">No firmware deployments yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Device</th>
              <th>Version</th>
              <th>Status</th>
              <th>Deployed</th>
            </tr>
          </thead>
          <tbody>
            {deployments.map((deployment) => (
              <tr key={deployment.id}>
                <td>
                  <Link href={`/deployments/${deployment.id}`}>{deployment.serial_number}</Link>
                  <SampleBadge show={deployment.is_sample} />
                </td>
                <td>{deployment.version}</td>
                <td>
                  <StatusBadge value={deployment.status} />
                </td>
                <td>{formatWhen(deployment.deployed_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
