import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { formatDate } from "@/lib/form";
import { listWarranties } from "@/lib/service";

export default async function WarrantiesPage() {
  const warranties = await listWarranties();
  return (
    <>
      <PageHeader title="Warranties" actionHref="/warranties/new" actionLabel="Add warranty" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {warranties.length === 0 ? (
        <p className="muted">No warranties yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Device</th>
              <th>Starts</th>
              <th>Ends</th>
            </tr>
          </thead>
          <tbody>
            {warranties.map((warranty) => (
              <tr key={warranty.id}>
                <td>
                  <Link href={`/warranties/${warranty.id}`}>{warranty.serial_number}</Link>
                  <SampleBadge show={warranty.is_sample} />
                </td>
                <td>{formatDate(warranty.starts_on)}</td>
                <td>{formatDate(warranty.ends_on)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
