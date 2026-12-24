import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate } from "@/lib/form";
import { listAmcContracts } from "@/lib/service";

export default async function AmcPage() {
  const contracts = await listAmcContracts();
  return (
    <>
      <PageHeader title="AMC" actionHref="/amc/new" actionLabel="Add AMC" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {contracts.length === 0 ? (
        <p className="muted">No AMC contracts yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Devices</th>
              <th>Status</th>
              <th>Ends</th>
            </tr>
          </thead>
          <tbody>
            {contracts.map((contract) => (
              <tr key={contract.id}>
                <td>
                  <Link href={`/amc/${contract.id}`}>{contract.customer_name}</Link>
                  <SampleBadge show={contract.is_sample} />
                </td>
                <td>{contract.device_count}</td>
                <td>
                  <StatusBadge value={contract.status} />
                </td>
                <td>{formatDate(contract.ends_on)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
