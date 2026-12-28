import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { formatWhen } from "@/lib/form";
import { listConfigurationHistory } from "@/lib/technical";

export default async function ConfigurationsPage() {
  const rows = await listConfigurationHistory();
  return (
    <>
      <PageHeader title="Configurations" actionHref="/configurations/new" actionLabel="Add configuration" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {rows.length === 0 ? (
        <p className="muted">No configuration history yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Device</th>
              <th>Recorded</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <Link href={`/configurations/${row.id}`}>{row.serial_number}</Link>
                  <SampleBadge show={row.is_sample} />
                </td>
                <td>{formatWhen(row.recorded_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
