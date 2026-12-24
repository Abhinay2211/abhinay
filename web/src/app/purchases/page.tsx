import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { listPurchases } from "@/lib/commercial";
import { formatDate } from "@/lib/form";

export default async function PurchasesPage() {
  const purchases = await listPurchases();
  return (
    <>
      <PageHeader title="Purchases" actionHref="/purchases/new" actionLabel="Add purchase" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {purchases.length === 0 ? (
        <p className="muted">No purchase references yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Reference</th>
              <th>Supplier</th>
              <th>Spare part</th>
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
                <td>{purchase.part_name ?? "—"}</td>
                <td>{formatDate(purchase.purchased_on)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
