import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { getProduct, listDevicesForProduct } from "@/lib/records";

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();
  const devices = await listDevicesForProduct(id);

  return (
    <>
      <div className="page-header">
        <h1>
          {product.name}
          <SampleBadge show={product.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/products/${product.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/products">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Model code</span>
          <span>{product.model_code}</span>
        </div>
      </div>
      <h2>Devices</h2>
      {devices.length === 0 ? (
        <p className="muted">No devices of this product.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Serial</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((device) => (
              <tr key={device.id}>
                <td>
                  <Link href={`/devices/${device.id}`}>{device.serial_number}</Link>
                  <SampleBadge show={device.is_sample} />
                </td>
                <td>
                  <StatusBadge value={device.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
