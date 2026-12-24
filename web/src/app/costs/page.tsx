import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { costHref, listCostEntries } from "@/lib/commercial";
import { formatDate, formatMoney } from "@/lib/form";

export default async function CostsPage() {
  const costs = await listCostEntries();
  return (
    <>
      <PageHeader title="Costs" actionHref="/costs/new" actionLabel="Add cost" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {costs.length === 0 ? (
        <p className="muted">No costs yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Related</th>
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
                <td>
                  <Link href={costHref(cost.related_kind, cost.related_id)}>{cost.related_kind}</Link>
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
