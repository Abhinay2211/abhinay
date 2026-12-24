import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { listSpareParts } from "@/lib/commercial";

export default async function SparePartsPage() {
  const parts = await listSpareParts();
  return (
    <>
      <PageHeader title="Spare parts" actionHref="/spare-parts/new" actionLabel="Add spare part" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {parts.length === 0 ? (
        <p className="muted">No spare parts yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Part code</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part) => (
              <tr key={part.id}>
                <td>
                  <Link href={`/spare-parts/${part.id}`}>{part.name}</Link>
                  <SampleBadge show={part.is_sample} />
                </td>
                <td>{part.part_code}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
