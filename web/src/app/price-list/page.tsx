import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { listPriceListItems } from "@/lib/commercial";
import { formatDate, formatMoney } from "@/lib/form";

export default async function PriceListPage() {
  const items = await listPriceListItems();
  return (
    <>
      <PageHeader title="Price list" actionHref="/price-list/new" actionLabel="Add price" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {items.length === 0 ? (
        <p className="muted">No prices yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Unit price</th>
              <th>Effective from</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <Link href={`/price-list/${item.id}`}>
                    {item.product_name} ({item.model_code})
                  </Link>
                  <SampleBadge show={item.is_sample} />
                </td>
                <td>{formatMoney(item.unit_price, item.currency)}</td>
                <td>{formatDate(item.effective_from)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
