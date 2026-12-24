import Link from "next/link";
import { notFound } from "next/navigation";
import { RelatedTasks } from "@/components/RelatedTasks";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate } from "@/lib/form";
import { listDevices } from "@/lib/records";
import { getAmcContract, listTasksForRelated } from "@/lib/service";

export default async function AmcDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const contract = await getAmcContract(id);
  if (!contract) notFound();
  const [tasks, devices] = await Promise.all([listTasksForRelated("amc", id), listDevices()]);
  const covered = devices.filter((device) => contract.device_ids.includes(device.id));
  return (
    <>
      <div className="page-header">
        <h1>
          AMC {contract.customer_name}
          <SampleBadge show={contract.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/amc/${contract.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/amc">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Customer</span>
          <Link href={`/customers/${contract.customer_id}`}>{contract.customer_name}</Link>
        </div>
        <div>
          <span className="muted">Status</span>
          <StatusBadge value={contract.status} />
        </div>
        <div>
          <span className="muted">Starts</span>
          <span>{formatDate(contract.starts_on)}</span>
        </div>
        <div>
          <span className="muted">Ends</span>
          <span>{formatDate(contract.ends_on)}</span>
        </div>
      </div>
      <h2>Covered devices</h2>
      {covered.length === 0 ? (
        <p className="muted">No devices on this contract.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Serial</th>
              <th>Site</th>
            </tr>
          </thead>
          <tbody>
            {covered.map((device) => (
              <tr key={device.id}>
                <td>
                  <Link href={`/devices/${device.id}`}>{device.serial_number}</Link>
                </td>
                <td>{device.site_name ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <RelatedTasks tasks={tasks} />
    </>
  );
}
