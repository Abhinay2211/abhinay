import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { formatDate } from "@/lib/form";
import { listFirmwareReleases } from "@/lib/technical";

export default async function FirmwarePage() {
  const releases = await listFirmwareReleases();
  return (
    <>
      <PageHeader title="Firmware" actionHref="/firmware/new" actionLabel="Add release" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {releases.length === 0 ? (
        <p className="muted">No firmware releases yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Version</th>
              <th>Released</th>
            </tr>
          </thead>
          <tbody>
            {releases.map((release) => (
              <tr key={release.id}>
                <td>
                  <Link href={`/firmware/${release.id}`}>
                    {release.product_name} ({release.model_code})
                  </Link>
                  <SampleBadge show={release.is_sample} />
                </td>
                <td>{release.version}</td>
                <td>{formatDate(release.released_on)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
