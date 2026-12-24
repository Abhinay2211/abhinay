import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { getSparePart, listComponentsForSparePart, listPurchasesForSparePart } from "@/lib/commercial";
import { formatDate } from "@/lib/form";

export default async function SparePartDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const part = await getSparePart(id);
  if (!part) notFound();
  const [purchases, components] = await Promise.all([listPurchasesForSparePart(id), listComponentsForSparePart(id)]);
  return (
    <>
      <div className="page-header">
        <h1>
          {part.name}
          <SampleBadge show={part.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/spare-parts/${part.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/spare-parts">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Part code</span>
          <span>{part.part_code}</span>
        </div>
      </div>
      <h2>Purchases</h2>
      {purchases.length === 0 ? (
        <p className="muted">No purchases for this spare part.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Reference</th>
              <th>Supplier</th>
              <th>Purchased</th>
            </tr>
          </thead>
          <tbody>
            {purchases.map((purchase) => (
              <tr key={purchase.id}>
                <td>
                  <Link href={`/purchases/${purchase.id}`}>{purchase.reference_code}</Link>
                  <SampleBadge show={purchase.is_sample} />
                </td>
                <td>{purchase.supplier_name}</td>
                <td>{formatDate(purchase.purchased_on)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Used on devices</h2>
      {components.length === 0 ? (
        <p className="muted">This spare part is not recorded on a device.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Device</th>
              <th>Quantity</th>
            </tr>
          </thead>
          <tbody>
            {components.map((component) => (
              <tr key={component.id}>
                <td>
                  <Link href={`/devices/${component.device_id}`}>{component.serial_number}</Link>
                  <SampleBadge show={component.is_sample} />
                </td>
                <td>{component.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
