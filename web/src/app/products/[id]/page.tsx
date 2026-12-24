import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { getProduct, listDevicesForProduct } from "@/lib/records";
import { listPriceListItems } from "@/lib/commercial";
import { formatDate, formatMoney } from "@/lib/form";

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();
  const [devices, prices] = await Promise.all([
    listDevicesForProduct(id),
    listPriceListItems().then((rows) => rows.filter((row) => row.product_id === id)),
  ]);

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
      <h2>Price list</h2>
      {prices.length === 0 ? (
        <p className="muted">No prices for this product.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Unit price</th>
              <th>Effective from</th>
            </tr>
          </thead>
          <tbody>
            {prices.map((item) => (
              <tr key={item.id}>
                <td>
                  <Link href={`/price-list/${item.id}`}>{formatMoney(item.unit_price, item.currency)}</Link>
                  <SampleBadge show={item.is_sample} />
                </td>
                <td>{formatDate(item.effective_from)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
