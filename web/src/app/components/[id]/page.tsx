import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { getDeviceComponent } from "@/lib/commercial";

export default async function ComponentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const component = await getDeviceComponent(id);
  if (!component) notFound();
  return (
    <>
      <div className="page-header">
        <h1>
          {component.serial_number} · {component.part_name}
          <SampleBadge show={component.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/components/${component.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/components">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Device</span>
          <Link href={`/devices/${component.device_id}`}>{component.serial_number}</Link>
        </div>
        <div>
          <span className="muted">Spare part</span>
          <Link href={`/spare-parts/${component.spare_part_id}`}>
            {component.part_name} ({component.part_code})
          </Link>
        </div>
        <div>
          <span className="muted">Quantity</span>
          <span>{component.quantity}</span>
        </div>
      </div>
    </>
  );
}
