import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { formatDate } from "@/lib/form";
import { getFirmwareRelease } from "@/lib/technical";

export default async function FirmwareDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const release = await getFirmwareRelease(id);
  if (!release) notFound();
  return (
    <>
      <div className="page-header">
        <h1>
          {release.product_name} {release.version}
          <SampleBadge show={release.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/firmware/${release.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/firmware">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Product</span>
          <Link href={`/products/${release.product_id}`}>
            {release.product_name} ({release.model_code})
          </Link>
        </div>
        <div>
          <span className="muted">Version</span>
          <span>{release.version}</span>
        </div>
        <div>
          <span className="muted">Released</span>
          <span>{formatDate(release.released_on)}</span>
        </div>
      </div>
    </>
  );
}
