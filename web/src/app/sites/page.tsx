import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { listSites } from "@/lib/records";

export default async function SitesPage() {
  const sites = await listSites();
  return (
    <>
      <PageHeader title="Sites" actionHref="/sites/new" actionLabel="Add site" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {sites.length === 0 ? (
        <p className="muted">No sites yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Customer</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {sites.map((site) => (
              <tr key={site.id}>
                <td>
                  <Link href={`/sites/${site.id}`}>{site.name}</Link>
                  <SampleBadge show={site.is_sample} />
                </td>
                <td>
                  <Link href={`/customers/${site.customer_id}`}>{site.customer_name}</Link>
                </td>
                <td>{site.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
