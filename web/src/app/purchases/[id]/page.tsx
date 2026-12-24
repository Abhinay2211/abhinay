import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { getPurchase, listCostsForRelated } from "@/lib/commercial";
import { formatDate, formatMoney } from "@/lib/form";

export default async function PurchaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const purchase = await getPurchase(id);
  if (!purchase) notFound();
  const costs = await listCostsForRelated("purchase", id);
  return (
    <>
      <div className="page-header">
        <h1>
          {purchase.reference_code}
          <SampleBadge show={purchase.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/purchases/${purchase.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/purchases">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Supplier</span>
          <span>{purchase.supplier_name}</span>
        </div>
        <div>
          <span className="muted">Purchased</span>
          <span>{formatDate(purchase.purchased_on)}</span>
        </div>
        <div>
          <span className="muted">Spare part</span>
          {purchase.spare_part_id ? (
            <Link href={`/spare-parts/${purchase.spare_part_id}`}>
              {purchase.part_name} ({purchase.part_code})
            </Link>
          ) : (
            <span>—</span>
          )}
        </div>
      </div>
      <h2>Costs</h2>
      {costs.length === 0 ? (
        <p className="muted">No costs recorded for this purchase.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Incurred</th>
            </tr>
          </thead>
          <tbody>
            {costs.map((cost) => (
              <tr key={cost.id}>
                <td>
                  <Link href={`/costs/${cost.id}`}>{formatMoney(cost.amount)}</Link>
                  <SampleBadge show={cost.is_sample} />
                </td>
                <td>{formatDate(cost.incurred_on)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
